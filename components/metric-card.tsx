"use client"

import { Card } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface MetricCardProps {
  title: string
  value: number
  unit: string
  icon: LucideIcon
  color?: "default" | "primary" | "accent" | "warning"
  precision?: number
}

const colorClasses = {
  default: "text-foreground",
  primary: "text-primary",
  accent: "text-accent",
  warning: "text-chart-3",
}

export function MetricCard({
  title,
  value,
  unit,
  icon: Icon,
  color = "default",
  precision = 1,
}: MetricCardProps) {
  return (
    <Card className="p-4 bg-card border-border">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted-foreground truncate">
            {title}
          </p>
          <div className="flex items-baseline gap-1 mt-2">
            <span className={`text-3xl font-bold tabular-nums ${colorClasses[color]}`}>
              {value.toFixed(precision)}
            </span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </div>
        </div>
        <div className={`p-2 rounded-lg bg-secondary ${colorClasses[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  )
}
