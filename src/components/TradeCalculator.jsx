import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card"
import { Button } from "./ui/button"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { NumericInput } from "./NumericInput"
import { ResultCard } from "./ResultCard"
import { TooltipProvider } from "./ui/tooltip"
import { 
  calculatePositionSize, 
  calculateNotionalValue, 
  calculateRequiredMargin, 
  calculateRiskRewardRatio, 
  calculateLiquidationPrice 
} from "@/lib/utils"
import { Calculator, TrendingUp, Shield, Target } from "lucide-react"

export function TradeCalculator() {
  const [inputs, setInputs] = useState({
    entryPrice: '',
    stopLossPrice: '',
    targetPrice: '',
    riskAmount: '',
    leverage: 1,
    isLong: true
  })

  const [results, setResults] = useState({
    positionSize: 0,
    notionalValue: 0,
    requiredMargin: 0,
    riskRewardRatio: 0,
    liquidationPrice: 0
  })

  const updateInput = (field, value) => {
    setInputs(prev => ({ ...prev, [field]: value }))
  }

  useEffect(() => {
    const { entryPrice, stopLossPrice, targetPrice, riskAmount, leverage, isLong } = inputs
    
    if (entryPrice && stopLossPrice && riskAmount) {
      const positionSize = calculatePositionSize(riskAmount, entryPrice, stopLossPrice)
      const notionalValue = calculateNotionalValue(positionSize, entryPrice)
      const requiredMargin = calculateRequiredMargin(notionalValue, leverage)
      const riskRewardRatio = calculateRiskRewardRatio(entryPrice, stopLossPrice, targetPrice)
      const liquidationPrice = calculateLiquidationPrice(entryPrice, leverage, isLong)

      setResults({
        positionSize,
        notionalValue,
        requiredMargin,
        riskRewardRatio,
        liquidationPrice
      })
    }
  }, [inputs])

  const handleReset = () => {
    setInputs({
      entryPrice: '',
      stopLossPrice: '',
      targetPrice: '',
      riskAmount: '',
      leverage: 1,
      isLong: true
    })
    setResults({
      positionSize: 0,
      notionalValue: 0,
      requiredMargin: 0,
      riskRewardRatio: 0,
      liquidationPrice: 0
    })
  }

  return (
    <TooltipProvider>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Input Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-5 w-5" />
              Trade Parameters
            </CardTitle>
            <CardDescription>
              Enter your trade details to calculate optimal position sizing and risk metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <NumericInput
                label="Entry Price"
                value={inputs.entryPrice}
                onChange={(value) => updateInput('entryPrice', value)}
                placeholder="50000"
                unit="USD"
                required
              />
              
              <NumericInput
                label="Stop Loss Price"
                value={inputs.stopLossPrice}
                onChange={(value) => updateInput('stopLossPrice', value)}
                placeholder="48000"
                unit="USD"
                required
              />
              
              <NumericInput
                label="Target Price"
                value={inputs.targetPrice}
                onChange={(value) => updateInput('targetPrice', value)}
                placeholder="55000"
                unit="USD"
              />
              
              <NumericInput
                label="Risk Amount"
                value={inputs.riskAmount}
                onChange={(value) => updateInput('riskAmount', value)}
                placeholder="1000"
                unit="USD"
                required
              />
              
              <NumericInput
                label="Leverage"
                value={inputs.leverage}
                onChange={(value) => updateInput('leverage', value)}
                placeholder="10"
                unit="x"
                min={1}
                max={100}
                step={1}
              />

              <div className="space-y-2">
                <Label className="text-sm font-medium">Position Type</Label>
                <div className="flex items-center space-x-2">
                  <Switch
                    checked={inputs.isLong}
                    onCheckedChange={(checked) => updateInput('isLong', checked)}
                  />
                  <Label>{inputs.isLong ? 'Long' : 'Short'}</Label>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                onClick={handleReset} 
                variant="outline"
                size="sm"
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ResultCard
            title="Position Size"
            value={results.positionSize}
            format="number"
            tooltip="The quantity of the asset you should buy/sell based on your risk tolerance"
          />
          
          <ResultCard
            title="Notional Value"
            value={results.notionalValue}
            format="currency"
            tooltip="The total dollar value of your position (Position Size × Entry Price)"
          />
          
          <ResultCard
            title="Required Margin"
            value={results.requiredMargin}
            format="currency"
            tooltip="The amount of capital you need to open this leveraged position"
          />
          
          <ResultCard
            title="Risk/Reward Ratio"
            value={results.riskRewardRatio}
            format="ratio"
            tooltip="The ratio of potential profit to potential loss. Higher is better."
          />
        </div>

        {/* Liquidation Price */}
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <Shield className="h-5 w-5" />
              Liquidation Price
            </CardTitle>
            <CardDescription>
              The price at which your position would be automatically closed
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-destructive">
              ${results.liquidationPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Keep your stop loss above this level to avoid liquidation
            </p>
          </CardContent>
        </Card>

        {/* Risk Assessment */}
        {inputs.entryPrice && inputs.stopLossPrice && inputs.riskAmount && (
          <Card className={results.riskRewardRatio >= 2 ? "border-accent/50" : results.riskRewardRatio >= 1 ? "border-yellow-500/50" : "border-destructive/50"}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {results.riskRewardRatio >= 2 && (
                  <p className="text-accent font-medium">✅ Excellent risk/reward ratio. This trade setup looks favorable.</p>
                )}
                {results.riskRewardRatio >= 1 && results.riskRewardRatio < 2 && (
                  <p className="text-yellow-500 font-medium">⚠️ Acceptable risk/reward ratio. Consider if this aligns with your strategy.</p>
                )}
                {results.riskRewardRatio < 1 && results.riskRewardRatio > 0 && (
                  <p className="text-destructive font-medium">❌ Poor risk/reward ratio. You're risking more than you could gain.</p>
                )}
                
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>• Position size keeps your risk to ${inputs.riskAmount}</p>
                  <p>• Required margin: {((results.requiredMargin / (inputs.riskAmount || 1)) * 100).toFixed(1)}% of your risk amount</p>
                  {results.liquidationPrice > 0 && (
                    <p>• Liquidation {inputs.isLong ? 'below' : 'above'} ${results.liquidationPrice.toFixed(2)}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </TooltipProvider>
  )
}