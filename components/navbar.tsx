"use client"

import { Button } from "@/components/ui/button"
import { Wallet, Loader2 } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"

export function Navbar() {
  const { walletAddress, isConnecting, connectWallet, disconnectWallet, error } = useWallet()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 glass">
      <div className="flex h-16 items-center justify-between px-6 md:px-8">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-foreground md:block hidden">ChainTrust DApp</h1>
        </div>

        <div className="flex items-center space-x-4">
          {error && <div className="text-sm text-destructive max-w-xs truncate">{error}</div>}

          {walletAddress ? (
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 rounded-lg bg-muted px-3 py-2">
                <Wallet className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">{formatAddress(walletAddress)}</span>
              </div>
              <Button variant="outline" size="sm" onClick={disconnectWallet}>
                Disconnect
              </Button>
            </div>
          ) : (
            <Button onClick={connectWallet} disabled={isConnecting} className="bg-primary hover:bg-primary/90">
              {isConnecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="mr-2 h-4 w-4" />
                  Connect Wallet
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
