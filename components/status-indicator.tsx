"use client"

interface StatusIndicatorProps {
  isOnline: boolean
  lastUpdate: Date
}

export function StatusIndicator({ isOnline, lastUpdate }: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <div
          className={`h-2.5 w-2.5 rounded-full ${
            isOnline ? "bg-chart-5 animate-pulse" : "bg-destructive"
          }`}
        />
        <span className="text-sm text-muted-foreground">
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>
      <span className="text-xs text-muted-foreground">
        Atualizado: {lastUpdate.toLocaleTimeString("pt-BR")}
      </span>
    </div>
  )
}
