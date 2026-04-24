import type { WeatherData, HistoricalDataPoint } from "./types"

// Gera dados mockados que simulam uma estação solarimétrica real
export function generateMockCurrentData(): WeatherData {
  const now = new Date()
  const hour = now.getHours()
  
  // Simula variação baseada na hora do dia (sol mais forte ao meio-dia)
  const solarFactor = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI))
  const baseRadiation = solarFactor * 1000
  
  return {
    timestamp: now,
    panelTemperature: 25 + solarFactor * 35 + (Math.random() - 0.5) * 5,
    batteryVoltage: 12.2 + Math.random() * 1.5,
    airTemperature: 22 + solarFactor * 10 + (Math.random() - 0.5) * 3,
    humidity: 45 + (1 - solarFactor) * 30 + (Math.random() - 0.5) * 10,
    moduleTemperature: 28 + solarFactor * 30 + (Math.random() - 0.5) * 4,
    windSpeed: 1 + Math.random() * 8,
    globalRadiation: baseRadiation + (Math.random() - 0.5) * 100,
    diffuseRadiation: baseRadiation * 0.2 + (Math.random() - 0.5) * 30,
    correctedDiffuseRadiation: baseRadiation * 0.18 + (Math.random() - 0.5) * 25,
    directRadiation: baseRadiation * 0.8 + (Math.random() - 0.5) * 80,
    azimuthAngle: (hour / 24) * 360 - 90,
    solarElevation: solarFactor * 90,
  }
}

export function generateMockHistoricalData(): HistoricalDataPoint[] {
  const data: HistoricalDataPoint[] = []
  const now = new Date()
  
  // Últimas 24 horas com dados a cada 30 minutos
  for (let i = 48; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 30 * 60 * 1000)
    const hour = time.getHours() + time.getMinutes() / 60
    const solarFactor = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI))
    const baseRadiation = solarFactor * 1000
    
    data.push({
      time: time.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      globalRadiation: Math.max(0, baseRadiation + (Math.random() - 0.5) * 100),
      diffuseRadiation: Math.max(0, baseRadiation * 0.2 + (Math.random() - 0.5) * 30),
      directRadiation: Math.max(0, baseRadiation * 0.8 + (Math.random() - 0.5) * 80),
      airTemperature: 22 + solarFactor * 10 + (Math.random() - 0.5) * 3,
      windSpeed: 1 + Math.random() * 8,
    })
  }
  
  return data
}
