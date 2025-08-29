import { Github, Twitter, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">LeverageLever</h3>
            <p className="text-sm text-muted-foreground">
              The most accurate crypto trading calculator for position sizing, risk management, and trade optimization.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Position Sizing</li>
              <li>Liquidation Calculator</li>
              <li>Risk/Reward Analysis</li>
              <li>Margin Requirements</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Trading Guide</li>
              <li>Risk Management</li>
              <li>API Documentation</li>
              <li>Support</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium">Connect</h4>
            <div className="flex space-x-4">
              <Github className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
              <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
              <Mail className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 LeverageLever. All rights reserved. Trade responsibly.</p>
          <p className="mt-2">
            <strong>Disclaimer:</strong> This tool is for educational purposes. Always do your own research and never risk more than you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  )
}