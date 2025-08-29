import { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { TradeCalculator } from './components/TradeCalculator'
import { motion } from 'framer-motion'

function App() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Hero Section */}
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Master Your <span className="text-primary">Crypto Trades</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Calculate optimal position sizes, manage risk effectively, and maximize your trading potential with our advanced trading calculator.
            </p>
          </div>

          {/* Calculator */}
          <TradeCalculator />

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          >
            <div className="text-center space-y-2">
              <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                <span className="text-primary font-bold">PS</span>
              </div>
              <h3 className="font-semibold">Position Sizing</h3>
              <p className="text-sm text-muted-foreground">
                Calculate the optimal trade size based on your risk tolerance
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="bg-accent/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                <span className="text-accent font-bold">RR</span>
              </div>
              <h3 className="font-semibold">Risk/Reward</h3>
              <p className="text-sm text-muted-foreground">
                Analyze the potential profit vs. loss for each trade setup
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="bg-destructive/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                <span className="text-destructive font-bold">LP</span>
              </div>
              <h3 className="font-semibold">Liquidation Price</h3>
              <p className="text-sm text-muted-foreground">
                Know exactly where your position will be force-closed
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <div className="bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mx-auto">
                <span className="text-primary font-bold">MR</span>
              </div>
              <h3 className="font-semibold">Margin Requirements</h3>
              <p className="text-sm text-muted-foreground">
                Understand the capital needed for leveraged positions
              </p>
            </div>
          </motion.div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  )
}

export default App