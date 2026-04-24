"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sun, CircleDot, Sparkles } from "lucide-react"

interface RadiationStatsProps {
  globalRadiation: number
  diffuseRadiation: number
  correctedDiffuseRadiation: number
  directRadiation: number
}

export function RadiationStats({
  globalRadiation,
  diffuseRadiation,
  correctedDiffuseRadiation,
  directRadiation
}: RadiationStatsProps) {
  const stats = [
    {
      label: "Radiação Global",
      value: globalRadiation,
      icon: Sun,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10"
    },
    {
      label: "Radiação Difusa",
      value: diffuseRadiation,
      icon: Sparkles,
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10"
    },
    {
      label: "Difusa Corrigida",
      value: correctedDiffuseRadiation,
      icon: CircleDot,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      label: "Radiação Direta",
      value: directRadiation,
      icon: Sun,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    }
  ]

  return (
    <div className="flex flex-col gap-2 h-full">
      {stats.map((stat) => (
        <Card key={stat.label} className="flex-1">
          <CardContent className="p-3 flex items-center justify-between h-full">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className={`p-1.5 rounded flex-shrink-0`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
              <span className="text-xs text-muted-foreground truncate">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-1 flex-shrink-0">
              <span className="text-lg font-bold text-foreground">
                {stat.value.toFixed(0)}
              </span>
              <span className="text-xs text-muted-foreground">W/m²</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
