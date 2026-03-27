/**
 * Central Weather Administration (CWA) API Service
 * Taiwan Open Data Integration
 */

const CWA_API_KEY = process.env.NEXT_PUBLIC_CWA_API_KEY
const BASE_URL = 'https://opendata.cwa.gov.tw/api/v1/rest/datastore'

export interface WeatherData {
  location: string
  description: string
  minTemp: number
  maxTemp: number
  rainPoP: number // Probability of Precipitation (%)
  startTime: string
  endTime: string
}

export interface FertilizationRisk {
  level: 'low' | 'medium' | 'high'
  message: string
  action: string
}

/**
 * Fetch 36-hour weather forecast for a specific location
 * @param locationName e.g., '臺北市', '南投縣'
 */
export async function getForecast(locationName: string = '臺北市'): Promise<WeatherData | null> {
  if (!CWA_API_KEY) {
    console.warn('CWA_API_KEY is not defined in environment variables.')
    return null
  }

  try {
    const url = `${BASE_URL}/F-C0032-001?Authorization=${CWA_API_KEY}&locationName=${encodeURIComponent(locationName)}`
    const response = await fetch(url)
    const data = await response.json()

    if (!data.success) throw new Error('CWA API Error: ' + data.message)

    const locationData = data.records.location[0]
    if (!locationData) return null

    const elements = locationData.weatherElement
    
    // Extracting first forecast period (typically next 12 hours)
    const wx = elements.find((e: any) => e.elementName === 'Wx').time[0].parameter.parameterName
    const pop = parseInt(elements.find((e: any) => e.elementName === 'PoP').time[0].parameter.parameterName)
    const minT = parseInt(elements.find((e: any) => e.elementName === 'MinT').time[0].parameter.parameterName)
    const maxT = parseInt(elements.find((e: any) => e.elementName === 'MaxT').time[0].parameter.parameterName)
    
    return {
      location: locationName,
      description: wx,
      rainPoP: pop,
      minTemp: minT,
      maxTemp: maxT,
      startTime: elements[0].time[0].startTime,
      endTime: elements[0].time[0].endTime
    }
  } catch (error) {
    console.error('Failed to fetch weather forecast:', error)
    return null
  }
}

/**
 * Assess fertilization risk based on weather data
 */
export function assessFertilizationRisk(data: WeatherData | null): FertilizationRisk {
  if (!data) {
    return { 
      level: 'low', 
      message: '無法取得氣象數據', 
      action: '請依現場狀況觀察後施肥' 
    }
  }

  if (data.rainPoP >= 70) {
    return {
      level: 'high',
      message: `警戒：降雨機率高達 ${data.rainPoP}% (${data.description})`,
      action: '強烈建議停止施肥，防止肥料遭大雨沖刷流失並造成環境負荷。'
    }
  }

  if (data.rainPoP >= 40) {
    return {
      level: 'medium',
      message: `注意：可能有短暫陣雨 (${data.description})`,
      action: '建議改用緩釋型肥料，或在雨後土壤濕潤時少量施用。'
    }
  }

  return {
    level: 'low',
    message: `天氣適宜：${data.description} (降雨機率 ${data.rainPoP}%)`,
    action: '氣候穩定，適合進行常規施肥作業。'
  }
}

/**
 * Mock data for development/testing
 */
export const MOCK_WEATHER: WeatherData = {
  location: '南投縣',
  description: '多雲短暫陣雨',
  minTemp: 22,
  maxTemp: 28,
  rainPoP: 20,
  startTime: new Date().toISOString(),
  endTime: new Date().toISOString()
}
