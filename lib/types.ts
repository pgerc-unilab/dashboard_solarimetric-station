export interface WeatherData {
  timestamp: Date
  panelTemperature: number // Temperatura do painel solar (ºC)
  batteryVoltage: number // Estado da bateria (V)
  airTemperature: number // Temperatura do ar (ºC)
  humidity: number // Umidade do ar (%)
  moduleTemperature: number // Temperatura do módulo (ºC)
  windSpeed: number // Velocidade do vento (m/s)
  globalRadiation: number // Radiação Global (W/m2)
  diffuseRadiation: number // Radiação Difusa (W/m2)
  correctedDiffuseRadiation: number // Radiação Difusa Corrigida (W/m2)
  directRadiation: number // Radiação Direta Calculada (W/m2)
  azimuthAngle: number // Ângulo Azimute (º)
  solarElevation: number // Elevação Solar (º)
}

export interface HistoricalDataPoint {
  time: string
  globalRadiation: number
  diffuseRadiation: number
  directRadiation: number
  airTemperature: number
  windSpeed: number
}
