"use client"

import { Card } from "@/components/ui/card"

interface BatteryGaugeProps {
  voltage: number
  minVoltage?: number
  maxVoltage?: number
}

export function BatteryGauge({ 
  voltage, 
  minVoltage = 10.5, 
  maxVoltage = 14.4 
}: BatteryGaugeProps) {
  const percentage = Math.min(100, Math.max(0, 
    ((voltage - minVoltage) / (maxVoltage - minVoltage)) * 100
  ))
  
  const getStatusColor = () => {
    if (percentage < 20) return "oklch(0.55 0.22 25)" // destructive
    if (percentage < 50) return "oklch(0.75 0.18 85)" // primary/warning
    return "oklch(0.7 0.15 140)" // green
  }

  return (
    <Card className="p-4 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Estado da Bateria
      </h3>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-10">
          {/* Corpo da bateria */}
          <div className="absolute inset-0 rounded-lg border-2 border-muted-foreground overflow-hidden">
            <div 
              className="h-full transition-all duration-500"
              style={{ 
                width: `${percentage}%`,
                backgroundColor: getStatusColor()
              }}
            />
          </div>
          {/* Terminal da bateria */}
          <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-2 h-4 bg-muted-foreground rounded-r" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground tabular-nums">
            {voltage.toFixed(2)}
            <span className="text-sm font-normal text-muted-foreground ml-1">V</span>
          </p>
          <p className="text-xs text-muted-foreground">{percentage.toFixed(0)}% carga</p>
        </div>
      </div>
    </Card>
  )
}
