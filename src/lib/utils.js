import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Trading calculation utilities
export const calculatePositionSize = (riskAmount, entryPrice, stopLossPrice) => {
  if (!entryPrice || !stopLossPrice || !riskAmount || entryPrice === stopLossPrice) {
    return 0
  }
  
  const riskPerUnit = Math.abs(entryPrice - stopLossPrice)
  return riskAmount / riskPerUnit
}

export const calculateNotionalValue = (positionSize, entryPrice) => {
  return positionSize * entryPrice
}

export const calculateRequiredMargin = (notionalValue, leverage) => {
  if (!leverage || leverage === 0) return notionalValue
  return notionalValue / leverage
}

export const calculateRiskRewardRatio = (entryPrice, stopLossPrice, targetPrice) => {
  if (!entryPrice || !stopLossPrice || !targetPrice) return 0
  
  const risk = Math.abs(entryPrice - stopLossPrice)
  const reward = Math.abs(targetPrice - entryPrice)
  
  if (risk === 0) return 0
  return reward / risk
}

export const calculateLiquidationPrice = (entryPrice, leverage, isLong = true) => {
  if (!entryPrice || !leverage || leverage === 0) return 0
  
  // Simplified liquidation calculation (varies by exchange)
  // Assuming 100% of margin can be lost before liquidation
  const marginRatio = 1 / leverage
  
  if (isLong) {
    return entryPrice * (1 - marginRatio)
  } else {
    return entryPrice * (1 + marginRatio)
  }
}

export const formatCurrency = (value, decimals = 2) => {
  if (typeof value !== 'number' || isNaN(value)) return '$0.00'
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export const formatNumber = (value, decimals = 2) => {
  if (typeof value !== 'number' || isNaN(value)) return '0'
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}