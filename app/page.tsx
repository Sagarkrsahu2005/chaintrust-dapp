"use client"

import { motion } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Award, Wallet, TrendingUp } from "lucide-react"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background">
      <Sidebar />

      <div className="md:ml-64">
        <Navbar />

        <PageTransition>
          <main className="flex-1 p-6 md:p-8">
            {/* Hero Section */}
            <motion.div
              className="mb-12 text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.4, 0.0, 0.2, 1] }}
            >
              <motion.h1
                className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-6xl font-[var(--font-playfair)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Trust with Blockchain
              </motion.h1>
              <motion.p
                className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Verify products, store certificates, and ensure authenticity with the power of blockchain technology.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 hover:scale-105 transition-all duration-200"
                >
                  Get Started
                </Button>
              </motion.div>
            </motion.div>

            

            {/* Feature Cards */}
            <StaggerContainer>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                <StaggerItem>
                  <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                    <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 h-full group">
                      <CardContent className="p-8">
                        <motion.div
                          className="mb-4 rounded-lg bg-primary/10 p-3 w-fit group-hover:bg-primary/20 transition-colors duration-300"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Shield className="h-8 w-8 text-primary" />
                        </motion.div>
                        <h3 className="mb-2 text-xl font-semibold text-foreground">Product Verification</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Instantly verify product authenticity using blockchain technology and smart contracts.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggerItem>

                <StaggerItem>
                  <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                    <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 h-full group">
                      <CardContent className="p-8">
                        <motion.div
                          className="mb-4 rounded-lg bg-accent/10 p-3 w-fit group-hover:bg-accent/20 transition-colors duration-300"
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Award className="h-8 w-8 text-accent" />
                        </motion.div>
                        <h3 className="mb-2 text-xl font-semibold text-foreground">Certificate Storage</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Securely store and manage certificates on IPFS with immutable blockchain records.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggerItem>

                <StaggerItem>
                  <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                    <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 h-full group">
                      <CardContent className="p-8">
                        <motion.div
                          className="mb-4 rounded-lg bg-chart-4/10 p-3 w-fit group-hover:bg-chart-4/20 transition-colors duration-300"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          <Wallet className="h-8 w-8 text-chart-4" />
                        </motion.div>
                        <h3 className="mb-2 text-xl font-semibold text-foreground">Wallet Integration</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Connect your MetaMask wallet to interact with the blockchain seamlessly.
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggerItem>
              </div>
            </StaggerContainer>
          </main>
        </PageTransition>

        <Footer />
      </div>
    </div>
  )
}
