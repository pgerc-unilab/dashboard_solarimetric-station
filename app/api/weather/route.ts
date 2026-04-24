import { NextResponse } from "next/server"
import { generateMockCurrentData, generateMockHistoricalData } from "@/lib/mock-data"

const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK_DATA !== "false"
const API_URL = process.env.NEXT_PUBLIC_API_URL || ""

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get("type") || "current"

  try {
    if (USE_MOCK) {
      if (type === "historical") {
        return NextResponse.json(generateMockHistoricalData())
      }
      return NextResponse.json(generateMockCurrentData())
    }

    // Em produção, faz proxy para a API real
    const endpoint = type === "historical" ? "/historical" : "/current"
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: "Falha ao buscar dados" },
      { status: 500 }
    )
  }
}
