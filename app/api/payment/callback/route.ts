import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { verifyCheckMacValue, ECPAY_CONFIG } from '@/lib/ecpay'

export async function POST(req: Request) {
  try {
    const formData = await req.formData()
    const payload: any = {}
    formData.forEach((value, key) => {
      payload[key] = value
    })

    console.log('ECPay Callback received:', payload)

    // 1. Verify CheckMacValue
    const isValid = verifyCheckMacValue(payload, ECPAY_CONFIG.HashKey, ECPAY_CONFIG.HashIV)
    
    if (!isValid) {
      console.error('ECPay Callback: Invalid CheckMacValue')
      return new Response('0|CheckMacValueVerifyFail', { status: 400 })
    }

    // 2. Check payment status
    // RtnCode 1 means success in ECPay
    if (payload.RtnCode === '1') {
      const supabase = await createClient()
      const tradeNo = payload.MerchantTradeNo

      // Update order status in database
      const { error } = await supabase
        .from('orders')
        .update({ 
          payment_status: 'paid',
          status: 'processing' // Move to processing after payment
        })
        .eq('ecpay_trade_no', tradeNo)

      if (error) {
        console.error('Order update error:', error)
        return new Response('0|DatabaseUpdateError', { status: 500 })
      }

      console.log(`Order ${tradeNo} marked as paid.`)
    }

    // 3. Respond with 1|OK to ECPay
    return new Response('1|OK')

  } catch (error: any) {
    console.error('ECPay Callback Error:', error)
    return new Response('0|Error', { status: 500 })
  }
}
