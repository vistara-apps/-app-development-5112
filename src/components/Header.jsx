import { useState } from "react"
import { Button } from "./ui/button"
import { Switch } from "./ui/switch"
import { Label } from "./ui/label"
import { TrendingUp, Moon, Sun, User, CreditCard } from "lucide-react"

export function Header({ darkMode, setDarkMode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleAuth = () => {
    setIsLoggedIn(!isLoggedIn)
  }

  const handleUpgrade = () => {
    alert("Upgrade to Premium to unlock advanced features like trade history, real-time data, and AI insights!")
  }

  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">LeverageLever</h1>
                <p className="text-sm text-muted-foreground">Calculate your crypto trades with precision</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4" />
              <Switch
                checked={darkMode}
                onCheckedChange={setDarkMode}
              />
              <Moon className="h-4 w-4" />
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2">
              {!isLoggedIn ? (
                <Button onClick={handleAuth} variant="outline" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              ) : (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Welcome back!</span>
                  <Button onClick={handleAuth} variant="ghost" size="sm">
                    Sign Out
                  </Button>
                </div>
              )}
              
              <Button onClick={handleUpgrade} size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <CreditCard className="h-4 w-4 mr-2" />
                Upgrade
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}