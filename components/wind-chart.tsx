"use client"

import { Card } from "@/components/ui/card"
import { Line, LineChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import type { HistoricalDataPoint } from "@/lib/types"

interface WindChartProps {
  data: HistoricalDataPoint[]
}

export function WindChart({ data }: WindChartProps) {
  return (
    <Card className="p-4 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Velocidade do Vento (m/s)
      </h3>
      <div className="h-[180px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
              width={40}
              domain={[0, "dataMax + 2"]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.14 0.01 250)",
                border: "1px solid oklch(0.25 0.01 250)",
                borderRadius: "8px",
                color: "oklch(0.95 0 0)",
              }}
              labelStyle={{ color: "oklch(0.6 0 0)" }}
              formatter={(value: number) => [`${value.toFixed(1)} m/s`, "Vento"]}
            />
            <Line
              type="monotone"
              dataKey="windSpeed"
              stroke="oklch(0.65 0.15 180)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
