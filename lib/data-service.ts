import type { WeatherData, HistoricalDataPoint } from "./types"
import { generateMockCurrentData, generateMockHistoricalData } from "./mock-data"

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false"
const API_URL = process.env.NEXT_PUBLIC_API_URL || ""

export async function fetchCurrentData(): Promise<WeatherData> {
  if (USE_MOCK) {
    // Simula delay de rede
    await new Promise((resolve) => setTimeout(resolve, 100))
    return generateMockCurrentData()
  }

  // Em produção, busca da API real
  const response = await fetch(`${API_URL}/current`, {
    cache: "no-store",
  })
  
  if (!response.ok) {
    throw new Error("Falha ao buscar dados atuais")
  }
  
  return response.json()
}

export async function fetchHistoricalData(): Promise<HistoricalDataPoint[]> {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    return generateMockHistoricalData()
  }

  const response = await fetch(`${API_URL}/historical`, {
    cache: "no-store",
  })
  
  if (!response.ok) {
    throw new Error("Falha ao buscar dados históricos")
  }
  
  return response.json()
}
