"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Shield, CheckCircle, XCircle, Loader2 } from "lucide-react"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"

type VerificationStatus = "idle" | "loading" | "success" | "failure"

export default function VerifyPage() {
  const [productId, setProductId] = useState("")
  const [status, setStatus] = useState<VerificationStatus>("idle")
  const [progress, setProgress] = useState(0)

  const handleVerify = async () => {
    if (!productId.trim()) return

    setStatus("loading")
    setProgress(0)

    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 10
      })
    }, 200)

    // Wait for 2 seconds as specified
    setTimeout(() => {
      clearInterval(progressInterval)
      setProgress(100)

      // Randomly determine success or failure
      const isSuccess = Math.random() > 0.5
      setStatus(isSuccess ? "success" : "failure")
    }, 2000)
  }

  const resetVerification = () => {
    setStatus("idle")
    setProgress(0)
    setProductId("")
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
              <h1 className="text-3xl font-bold text-foreground mb-2 font-[var(--font-playfair)]">
                Product Verification
              </h1>
              <p className="text-muted-foreground">Enter a product ID to verify its authenticity on the blockchain.</p>
            </motion.div>

            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="glass-card bg-card/60 w-full max-w-md hover:bg-card/80 transition-all duration-300">
                  <CardHeader className="text-center">
                    <motion.div
                      className="mx-auto mb-4 rounded-lg bg-primary/10 p-3 w-fit"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <Shield className="h-12 w-12 text-primary" />
                    </motion.div>
                    <CardTitle className="text-xl">Verify Product</CardTitle>
                    <p className="text-muted-foreground text-sm">
                      Check product authenticity using blockchain verification
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-6">
                    {/* Product ID Input */}
                    <div className="space-y-2">
                      <Label htmlFor="productId" className="text-sm font-medium">
                        Product ID
                      </Label>
                      <div className="relative">
                        <Input
                          id="productId"
                          type="text"
                          placeholder="Enter product ID (e.g., CT-2024-001)"
                          value={productId}
                          onChange={(e) => setProductId(e.target.value)}
                          disabled={status === "loading"}
                          className="pr-4 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                        />
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <AnimatePresence>
                      {status === "loading" && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-2"
                        >
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Verifying...</span>
                            <span className="text-muted-foreground">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Verify Button */}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={handleVerify}
                        disabled={!productId.trim() || status === "loading"}
                        className="w-full bg-primary hover:bg-primary/90 transition-all duration-200"
                      >
                        {status === "loading" ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Verifying Product...
                          </>
                        ) : (
                          <>
                            <Shield className="mr-2 h-4 w-4" />
                            Verify Product
                          </>
                        )}
                      </Button>
                    </motion.div>

                    {/* Results */}
                    <AnimatePresence>
                      {(status === "success" || status === "failure") && (
                        <motion.div
                          initial={{ opacity: 0, y: 20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -20, scale: 0.95 }}
                          transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                          <Alert
                            className={
                              status === "success"
                                ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                                : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
                            }
                          >
                            <div className="flex items-center space-x-2">
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 500, damping: 15, delay: 0.1 }}
                              >
                                {status === "success" ? (
                                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                                ) : (
                                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                )}
                              </motion.div>
                              <AlertDescription
                                className={
                                  status === "success"
                                    ? "text-green-800 dark:text-green-200"
                                    : "text-red-800 dark:text-red-200"
                                }
                              >
                                {status === "success" ? "✅ Product Verified on Blockchain" : "❌ Product Not Found"}
                              </AlertDescription>
                            </div>
                          </Alert>

                          {status === "success" && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="mt-4 p-4 rounded-lg bg-muted/50 space-y-2"
                            >
                              <h4 className="font-medium text-sm">Verification Details</h4>
                              <div className="space-y-1 text-xs text-muted-foreground">
                                <div className="flex justify-between">
                                  <span>Product ID:</span>
                                  <span className="font-mono">{productId}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Block Hash:</span>
                                  <span className="font-mono">0x742d35...3b8D4</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Verified At:</span>
                                  <span>{new Date().toLocaleString()}</span>
                                </div>
                              </div>
                            </motion.div>
                          )}

                          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              variant="outline"
                              onClick={resetVerification}
                              className="w-full mt-4 bg-transparent"
                            >
                              Verify Another Product
                            </Button>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Info Section */}
            <StaggerContainer>
              <div className="mt-12 max-w-4xl mx-auto">
                <div className="grid gap-6 md:grid-cols-3">
                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 group">
                        <CardContent className="p-6 text-center">
                          <motion.div
                            className="mx-auto mb-4 rounded-lg bg-primary/10 p-3 w-fit group-hover:bg-primary/20 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Shield className="h-8 w-8 text-primary" />
                          </motion.div>
                          <h3 className="font-semibold mb-2">Blockchain Security</h3>
                          <p className="text-sm text-muted-foreground">
                            All product verifications are secured by blockchain technology
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>

                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 group">
                        <CardContent className="p-6 text-center">
                          <motion.div
                            className="mx-auto mb-4 rounded-lg bg-accent/10 p-3 w-fit group-hover:bg-accent/20 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: -5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <CheckCircle className="h-8 w-8 text-accent" />
                          </motion.div>
                          <h3 className="font-semibold mb-2">Instant Verification</h3>
                          <p className="text-sm text-muted-foreground">Get immediate results on product authenticity</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>

                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 group">
                        <CardContent className="p-6 text-center">
                          <motion.div
                            className="mx-auto mb-4 rounded-lg bg-chart-4/10 p-3 w-fit group-hover:bg-chart-4/20 transition-colors duration-300"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <XCircle className="h-8 w-8 text-chart-4" />
                          </motion.div>
                          <h3 className="font-semibold mb-2">Fraud Protection</h3>
                          <p className="text-sm text-muted-foreground">
                            Protect against counterfeit and fraudulent products
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>
                </div>
              </div>
            </StaggerContainer>
          </main>
        </PageTransition>

        <Footer />
      </div>
    </div>
  )
}
