import crypto from 'crypto'

/**
 * ECPay Utility for Taiwan Payment Gateway Integration
 */

interface ECPayParams {
  MerchantID: string
  MerchantTradeNo: string
  MerchantTradeDate: string
  PaymentType: string
  TotalAmount: number
  TradeDesc: string
  ItemName: string
  ReturnURL: string
  ChoosePayment: string
  CheckMacValue?: string
  [key: string]: string | number | undefined
}

export function generateCheckMacValue(params: ECPayParams, HashKey: string, HashIV: string) {
  // 1. Sort parameters alphabetically
  const sortedKeys = Object.keys(params).sort()
  
  // 2. Concatenate parameters into a query string
  let queryStr = sortedKeys
    .filter(key => key !== 'CheckMacValue')
    .map(key => `${key}=${params[key]}`)
    .join('&')

  // 3. Add HashKey and HashIV
  queryStr = `HashKey=${HashKey}&${queryStr}&HashIV=${HashIV}`

  // 4. URL encode and replace special characters
  let encoded = encodeURIComponent(queryStr).toLowerCase()
  
  // ECPay specific replacements
  encoded = encoded
    .replace(/%2d/g, '-')
    .replace(/%5f/g, '_')
    .replace(/%2e/g, '.')
    .replace(/%21/g, '!')
    .replace(/%2a/g, '*')
    .replace(/%28/g, '(')
    .replace(/%29/g, ')')

  // 5. SHA256 and Uppercase
  return crypto
    .createHash('sha256')
    .update(encoded)
    .digest('hex')
    .toUpperCase()
}

/**
 * Validates the callback parameters from ECPay
 */
export function verifyCheckMacValue(params: any, HashKey: string, HashIV: string) {
  const { CheckMacValue, ...rest } = params
  const computed = generateCheckMacValue(rest, HashKey, HashIV)
  return computed === CheckMacValue
}

/**
 * Simple sandbox config
 */
export const ECPAY_CONFIG = {
  MerchantID: '2000132', // Sandbox ID
  HashKey: '5294y06JbCWpE5vM', // Sandbox HashKey
  HashIV: 'v77hoKGq4kWxJvU5', // Sandbox HashIV
  ActionURL: 'https://payment-stage.ecpay.com.tw/Cashier/AioCheckOut/V5',
}
