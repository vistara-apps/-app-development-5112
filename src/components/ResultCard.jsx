import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"
import { Info } from "lucide-react"
import { formatCurrency, formatNumber } from "@/lib/utils"

export function ResultCard({ title, value, format = "currency", tooltip, className }) {
  const formatValue = (val) => {
    if (format === "currency") return formatCurrency(val)
    if (format === "ratio") return `${formatNumber(val)}:1`
    return formatNumber(val)
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          {title}
          {tooltip && (
            <Tooltip>
              <TooltipTrigger>
                <Info className="h-4 w-4 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="max-w-xs">{tooltip}</p>
              </TooltipContent>
            </Tooltip>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold text-accent">
          {formatValue(value)}
        </p>
      </CardContent>
    </Card>
  )
}