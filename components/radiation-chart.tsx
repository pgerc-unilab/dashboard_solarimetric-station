"use client"

import { Card } from "@/components/ui/card"
import { Area, AreaChart, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from "recharts"
import type { HistoricalDataPoint } from "@/lib/types"

interface RadiationChartProps {
  data: HistoricalDataPoint[]
}

export function RadiationChart({ data }: RadiationChartProps) {
  return (
    <Card className="p-4 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Radiação Solar (W/m²)
      </h3>
      <div className="h-[380px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="globalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.75 0.18 85)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.75 0.18 85)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="diffuseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.65 0.15 180)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.65 0.15 180)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="directGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="oklch(0.7 0.2 30)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="oklch(0.7 0.2 30)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              stroke="oklch(0.6 0 0)" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis 
              stroke="oklch(0.6 0 0)" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={50}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.14 0.01 250)",
                border: "1px solid oklch(0.25 0.01 250)",
                borderRadius: "8px",
                color: "oklch(0.95 0 0)",
              }}
              labelStyle={{ color: "oklch(0.6 0 0)" }}
            />
            <Legend 
              wrapperStyle={{ fontSize: "12px", color: "oklch(0.6 0 0)" }}
            />
            <Area
              type="monotone"
              dataKey="globalRadiation"
              name="Global"
              stroke="oklch(0.75 0.18 85)"
              fill="url(#globalGradient)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="diffuseRadiation"
              name="Difusa"
              stroke="oklch(0.65 0.15 180)"
              fill="url(#diffuseGradient)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="directRadiation"
              name="Direta"
              stroke="oklch(0.7 0.2 30)"
              fill="url(#directGradient)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
