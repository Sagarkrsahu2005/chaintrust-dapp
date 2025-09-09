"use client"

import { motion } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wallet, Copy, ExternalLink, CheckCircle, AlertCircle } from "lucide-react"
import { useWallet } from "@/hooks/use-wallet"
import { useState } from "react"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"

export default function WalletPage() {
  const { walletAddress, balance, connectWallet, disconnectWallet, isConnecting, error } = useWallet()
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const openInEtherscan = () => {
    if (walletAddress) {
      window.open(`https://etherscan.io/address/${walletAddress}`, "_blank")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Sidebar />

      <div className="md:ml-64">
        <Navbar />

        <PageTransition>
          <main className="flex-1 p-6 md:p-8">
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl font-bold text-foreground mb-2 font-[var(--font-playfair)]">Wallet</h1>
              <p className="text-muted-foreground">Manage your blockchain wallet connection and view your balance.</p>
            </motion.div>

            {!walletAddress ? (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex justify-center"
              >
                <Card className="glass-card bg-card/60 max-w-md mx-auto hover:bg-card/80 transition-all duration-300">
                  <CardHeader className="text-center">
                    <motion.div
                      className="mx-auto mb-4 rounded-lg bg-primary/10 p-3 w-fit"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <Wallet className="h-12 w-12 text-primary" />
                    </motion.div>
                    <CardTitle className="text-xl">Connect Your Wallet</CardTitle>
                    <p className="text-muted-foreground">
                      Connect your MetaMask wallet to start using ChainTrust DApp.
                    </p>
                  </CardHeader>
                  <CardContent className="text-center">
                    {error && (
                      <motion.div
                        className="mb-4 p-3 rounded-lg bg-destructive/10 border border-destructive/20"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center justify-center space-x-2 text-destructive">
                          <AlertCircle className="h-4 w-4" />
                          <span className="text-sm">{error}</span>
                        </div>
                      </motion.div>
                    )}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={connectWallet}
                        disabled={isConnecting}
                        className="w-full bg-primary hover:bg-primary/90 transition-all duration-200"
                      >
                        {isConnecting ? "Connecting..." : "Connect MetaMask"}
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <StaggerContainer>
                <div className="grid gap-6 md:grid-cols-2">
                  {/* Wallet Info Card */}
                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300">
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Wallet className="h-5 w-5" />
                            <span>Wallet Information</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Address</label>
                            <div className="flex items-center space-x-2 mt-1">
                              <code className="flex-1 p-2 bg-muted rounded text-sm font-mono">{walletAddress}</code>
                              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                <Button variant="outline" size="sm" onClick={() => copyToClipboard(walletAddress)}>
                                  {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                </Button>
                              </motion.div>
                            </div>
                          </div>

                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Network</label>
                            <div className="mt-1">
                              <Badge variant="secondary">Ethereum Mainnet</Badge>
                            </div>
                          </div>

                          <div className="flex space-x-2">
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
                              <Button variant="outline" onClick={openInEtherscan} className="w-full bg-transparent">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                View on Etherscan
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button variant="destructive" onClick={disconnectWallet}>
                                Disconnect
                              </Button>
                            </motion.div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>

                  {/* Balance Card */}
                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300">
                        <CardHeader>
                          <CardTitle>Balance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center">
                            <motion.div
                              className="text-4xl font-bold text-foreground mb-2"
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.5, delay: 0.3 }}
                            >
                              {balance || "0.0000"} ETH
                            </motion.div>
                            <p className="text-muted-foreground">Ethereum Balance</p>
                          </div>

                          <div className="mt-6 space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Available</span>
                              <span className="font-medium">{balance || "0.0000"} ETH</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">USD Value</span>
                              <span className="font-medium">
                                ${balance ? (Number.parseFloat(balance) * 3500).toFixed(2) : "0.00"}
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>

                  {/* Transaction History Placeholder */}
                  <StaggerItem>
                    <motion.div
                      whileHover={{ y: -5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="md:col-span-2"
                    >
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300">
                        <CardHeader>
                          <CardTitle>Recent Transactions</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center py-8">
                            <motion.div
                              className="mx-auto mb-4 rounded-lg bg-muted/50 p-3 w-fit"
                              whileHover={{ scale: 1.1 }}
                              transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                              <Wallet className="h-8 w-8 text-muted-foreground" />
                            </motion.div>
                            <p className="text-muted-foreground">
                              No recent transactions found. Start using ChainTrust to see your transaction history.
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>
                </div>
              </StaggerContainer>
            )}
          </main>
        </PageTransition>

        <Footer />
      </div>
    </div>
  )
}
