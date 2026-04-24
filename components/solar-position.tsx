"use client"

import { Card } from "@/components/ui/card"

interface SolarPositionProps {
  azimuth: number
  elevation: number
}

export function SolarPosition({ azimuth, elevation }: SolarPositionProps) {
  // Normaliza azimute para 0-360
  const normalizedAzimuth = ((azimuth % 360) + 360) % 360
  // Converte para posição no círculo (0º = Norte, 90º = Leste)
  const sunX = 50 + 35 * Math.sin((normalizedAzimuth * Math.PI) / 180) * Math.cos((elevation * Math.PI) / 180)
  const sunY = 50 - 35 * Math.cos((normalizedAzimuth * Math.PI) / 180) * Math.cos((elevation * Math.PI) / 180)

  return (
    <Card className="p-4 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Posição Solar
      </h3>
      <div className="flex items-center gap-6">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Círculo externo */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="oklch(0.25 0.01 250)"
              strokeWidth="1"
            />
            {/* Círculos de elevação */}
            <circle
              cx="50"
              cy="50"
              r="26"
              fill="none"
              stroke="oklch(0.25 0.01 250)"
              strokeWidth="0.5"
              strokeDasharray="2,2"
            />
            <circle
              cx="50"
              cy="50"
              r="13"
              fill="none"
              stroke="oklch(0.25 0.01 250)"
              strokeWidth="0.5"
              strokeDasharray="2,2"
            />
            {/* Linhas cardeais */}
            <line x1="50" y1="8" x2="50" y2="92" stroke="oklch(0.25 0.01 250)" strokeWidth="0.5" />
            <line x1="8" y1="50" x2="92" y2="50" stroke="oklch(0.25 0.01 250)" strokeWidth="0.5" />
            {/* Labels */}
            <text x="50" y="6" textAnchor="middle" fill="oklch(0.6 0 0)" fontSize="6">N</text>
            <text x="94" y="52" textAnchor="middle" fill="oklch(0.6 0 0)" fontSize="6">L</text>
            <text x="50" y="98" textAnchor="middle" fill="oklch(0.6 0 0)" fontSize="6">S</text>
            <text x="6" y="52" textAnchor="middle" fill="oklch(0.6 0 0)" fontSize="6">O</text>
            {/* Sol */}
            {elevation > 0 && (
              <circle
                cx={sunX}
                cy={sunY}
                r="6"
                fill="oklch(0.75 0.18 85)"
                className="drop-shadow-lg"
              >
                <animate
                  attributeName="r"
                  values="5;7;5"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </svg>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-muted-foreground">Azimute</p>
            <p className="text-xl font-bold text-foreground tabular-nums">
              {azimuth.toFixed(1)}º
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Elevação</p>
            <p className="text-xl font-bold text-foreground tabular-nums">
              {elevation.toFixed(1)}º
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
