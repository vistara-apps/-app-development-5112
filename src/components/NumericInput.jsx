import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { cn } from "@/lib/utils"

export function NumericInput({ 
  label, 
  value, 
  onChange, 
  placeholder, 
  unit, 
  className,
  step = "any",
  min,
  max,
  required = false 
}) {
  const handleChange = (e) => {
    const val = e.target.value
    if (val === '' || !isNaN(parseFloat(val))) {
      onChange(val === '' ? '' : parseFloat(val))
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={label} className="text-sm font-medium">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <div className="relative">
        <Input
          id={label}
          type="number"
          step={step}
          min={min}
          max={max}
          value={value === '' || value === 0 ? '' : value}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            "pr-12",
            unit && "pr-16"
          )}
        />
        {unit && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-muted-foreground text-sm">{unit}</span>
          </div>
        )}
      </div>
    </div>
  )
}