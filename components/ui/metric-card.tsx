import type React from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  className?: string
}

export function MetricCard({ title, value, change, changeLabel, icon, className }: MetricCardProps) {
  const isPositive = change && change > 0
  const isNegative = change && change < 0

  return (
    <Card className={cn("bg-card", className)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold mt-1">{value}</p>
            {change !== undefined && (
              <div
                className={cn(
                  "flex items-center gap-1 mt-1 text-xs font-medium",
                  isPositive && "text-emerald-600",
                  isNegative && "text-red-600",
                  !isPositive && !isNegative && "text-muted-foreground",
                )}
              >
                {isPositive && <TrendingUp size={12} />}
                {isNegative && <TrendingDown size={12} />}
                <span>
                  {isPositive ? "+" : ""}
                  {change}
                  {changeLabel || "%"}
                </span>
              </div>
            )}
          </div>
          {icon && <div className="p-2 bg-muted rounded-lg">{icon}</div>}
        </div>
      </CardContent>
    </Card>
  )
}
