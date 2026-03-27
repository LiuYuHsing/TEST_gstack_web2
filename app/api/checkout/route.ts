import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { generateCheckMacValue, ECPAY_CONFIG } from '@/lib/ecpay'

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: '请先登入' }, { status: 401 })
    }

    const { items, totalAmount, shippingInfo } = await req.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: '购物车是空的' }, { status: 400 })
    }

    // 1. Create order in database
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: user.id,
        total_amount: totalAmount,
        status: 'pending',
        payment_status: 'unpaid',
        shipping_info: shippingInfo,
      })
      .select()
      .single()

    if (orderError) throw orderError

    // 2. Create order items
    const orderItems = items.map((item: any) => ({
      order_id: order.id,
      product_id: item.id,
      quantity: item.quantity,
      unit_price: item.price,
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) throw itemsError

    // 3. Prepare ECPay parameters
    const tradeNo = `OD${Date.now()}${order.id.slice(0, 4)}`.toUpperCase().slice(0, 20)
    const tradeDate = new Date().toLocaleString('zh-TW', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false 
    }).replace(/\//g, '/')

    const ecpayParams: any = {
      MerchantID: ECPAY_CONFIG.MerchantID,
      MerchantTradeNo: tradeNo,
      MerchantTradeDate: tradeDate,
      PaymentType: 'aio',
      TotalAmount: totalAmount,
      TradeDesc: '肥料銷售與農學指導平台訂單',
      ItemName: items.map((i: any) => `${i.name} x ${i.quantity}`).join('#'),
      ReturnURL: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/payment/callback`,
      ClientBackURL: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/orders/${order.id}`,
      ChoosePayment: 'ALL',
      EncryptType: '1',
    }

    // Generate CheckMacValue
    ecpayParams.CheckMacValue = generateCheckMacValue(
      ecpayParams, 
      ECPAY_CONFIG.HashKey, 
      ECPAY_CONFIG.HashIV
    )

    // 4. Update order with trade number
    await supabase.from('orders').update({ ecpay_trade_no: tradeNo }).eq('id', order.id)

    return NextResponse.json({
      url: ECPAY_CONFIG.ActionURL,
      params: ecpayParams
    })

  } catch (error: any) {
    console.error('Checkout error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
