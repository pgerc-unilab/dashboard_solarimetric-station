"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import useSWR from "swr"
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Cpu,
  Activity,
  Menu
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { MetricCard } from "./metric-card"
import { StatusIndicator } from "./status-indicator"
import { ThemeToggle } from "./theme-toggle"
import { RadiationChart } from "./radiation-chart"
import { RadiationStats } from "./radiation-stats"
import { CameraFeed } from "./camera-feed"
import { TemperatureChart } from "./temperature-chart"
import { WindChart } from "./wind-chart"
import { SolarPosition } from "./solar-position"
import { BatteryGauge } from "./battery-gauge"
import type { WeatherData, HistoricalDataPoint } from "@/lib/types"

const CAMERA_URL = process.env.NEXT_PUBLIC_CAMERA_URL || ""
const CAMERA_ENABLED = process.env.NEXT_PUBLIC_CAMERA_ENABLED === "true"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function Dashboard() {
  const [lastUpdate, setLastUpdate] = useState(new Date())

  const { data: currentData, error: currentError } = useSWR<WeatherData>(
    "/api/weather?type=current",
    fetcher,
    { refreshInterval: 5000 }
  )

  const { data: historicalData, error: historicalError } = useSWR<HistoricalDataPoint[]>(
    "/api/weather?type=historical",
    fetcher,
    { refreshInterval: 30000 }
  )

  const updateLastUpdate = useCallback(() => {
    setLastUpdate(new Date())
  }, [])

  useEffect(() => {
    if (currentData) {
      updateLastUpdate()
    }
  }, [currentData, updateLastUpdate])

  const isOnline = !currentError && !!currentData
  const isLoading = !currentData && !currentError

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-12 w-12 text-primary animate-pulse mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando dados...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-3 md:p-4 lg:p-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        {/* Lado esquerdo: logos + textos */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Logos lado a lado */}
          <div className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo-optimized.png"
              alt="Logo PGERC"
              width={56}
              height={56}
              className="h-12 w-12 md:h-14 md:w-14"
              priority
            />
            <Image
              src="/logo-unilab.png"
              alt="UNILAB"
              width={56}
              height={56}
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
              priority
            />
          </div>

          {/* Textos */}
          <div>
            <h1 className="text-lg md:text-2xl lg:text-3xl font-bold text-foreground leading-tight">
              Estação Solarimétrica
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground">Monitoramento em Tempo Real</p>
            <p className="text-xs text-muted-foreground/70">Campus Auroras, Redenção - CE</p>
          </div>
        </div>

        {/* Lado direito: menu + toggle + status */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <ThemeToggle />
          <Link href="/downloads">
            <Button variant="outline" size="icon" className="h-9 w-9" aria-label="Abrir menu de downloads">
              <Menu className="h-4 w-4" />
            </Button>
          </Link>
          <StatusIndicator isOnline={isOnline} lastUpdate={lastUpdate} />
        </div>
      </header>

      {/* Main Grid */}
      <div className="space-y-4">
        {/* Row 1: Gráfico + Stats + Câmera */}
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Gráfico de Radiação */}
          <div className="flex-1 min-h-[300px] md:min-h-[360px] lg:min-h-[400px]">
            <RadiationChart data={historicalData || []} />
          </div>

          {/* Stats + Câmera */}
          <div className="flex flex-row lg:flex-row gap-3 lg:w-[48%]">
            {/* Stats de Radiação - Vertical */}
            <div className="w-44 md:w-48 shrink-0">
              <RadiationStats
                globalRadiation={currentData?.globalRadiation || 0}
                diffuseRadiation={currentData?.diffuseRadiation || 0}
                correctedDiffuseRadiation={currentData?.correctedDiffuseRadiation || 0}
                directRadiation={currentData?.directRadiation || 0}
              />
            </div>

            {/* Câmera da Estação */}
            <div className="flex-1 min-h-[300px] md:min-h-[360px] lg:min-h-[400px]">
              <CameraFeed 
                streamUrl={CAMERA_URL} 
                isConnected={CAMERA_ENABLED && !!CAMERA_URL} 
              />
            </div>
          </div>
        </div>

        {/* Row 2: Gráficos Secundários */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-6">
            <TemperatureChart data={historicalData || []} />
          </div>
          <div className="col-span-12 lg:col-span-6">
            <WindChart data={historicalData || []} />
          </div>
        </div>

        {/* Row 3: Métricas Ambientais */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Temp. do Ar"
            value={currentData?.airTemperature || 0}
            unit="ºC"
            icon={Thermometer}
            color="warning"
          />
          <MetricCard
            title="Umidade do Ar"
            value={currentData?.humidity || 0}
            unit="%"
            icon={Droplets}
            color="accent"
            precision={0}
          />
          <MetricCard
            title="Vel. do Vento"
            value={currentData?.windSpeed || 0}
            unit="m/s"
            icon={Wind}
            color="accent"
          />
          <MetricCard
            title="Temp. do Painel"
            value={currentData?.panelTemperature || 0}
            unit="ºC"
            icon={Thermometer}
            color="primary"
          />
        </div>

        {/* Row 4: Status do Sistema */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <SolarPosition
              azimuth={currentData?.azimuthAngle || 0}
              elevation={currentData?.solarElevation || 0}
            />
          </div>
          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <BatteryGauge voltage={currentData?.batteryVoltage || 12} />
          </div>
          <div className="col-span-12 lg:col-span-4">
            <MetricCard
              title="Temp. do Módulo"
              value={currentData?.moduleTemperature || 0}
              unit="ºC"
              icon={Cpu}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-6 text-center">
        <p className="text-xs text-muted-foreground">
          Atualização automática a cada 5 segundos • Dados simulados
        </p>
      </footer>
    </div>
  )
}
