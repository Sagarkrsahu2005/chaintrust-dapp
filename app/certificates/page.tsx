"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sidebar } from "@/components/sidebar"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, File, ImageIcon, Copy, CheckCircle, X, FileText, Loader2, Award } from "lucide-react"
import { PageTransition, StaggerContainer, StaggerItem } from "@/components/page-transition"

interface UploadedFile {
  file: File
  preview?: string
}

type UploadStatus = "idle" | "uploading" | "success" | "error"

export default function CertificatesPage() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null)
  const [uploadStatus, setUploadStatus] = useState<UploadStatus>("idle")
  const [uploadProgress, setUploadProgress] = useState(0)
  const [ipfsCid, setIpfsCid] = useState("")
  const [copied, setCopied] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileSelect = (file: File) => {
    // Check if file is image or PDF
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf"]
    if (!allowedTypes.includes(file.type)) {
      alert("Please upload an image (JPEG, PNG, GIF, WebP) or PDF file.")
      return
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("File size must be less than 10MB.")
      return
    }

    const uploadedFile: UploadedFile = { file }

    // Create preview for images
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        uploadedFile.preview = e.target?.result as string
        setUploadedFile(uploadedFile)
      }
      reader.readAsDataURL(file)
    } else {
      setUploadedFile(uploadedFile)
    }

    // Reset previous upload state
    setUploadStatus("idle")
    setUploadProgress(0)
    setIpfsCid("")
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const handleUploadToIPFS = async () => {
    if (!uploadedFile) return

    setUploadStatus("uploading")
    setUploadProgress(0)

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 8
      })
    }, 200)

    // Wait for 2.5 seconds as specified
    setTimeout(() => {
      clearInterval(progressInterval)
      setUploadProgress(100)

      const mockCid = `QmYwAPJzv5CZsnA625s3Xf2nemtYgPpHdWEz79ojWnPbdG`
      setIpfsCid(mockCid)
      setUploadStatus("success")
    }, 2500)
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const removeFile = () => {
    setUploadedFile(null)
    setUploadStatus("idle")
    setUploadProgress(0)
    setIpfsCid("")
  }

  const resetUpload = () => {
    setUploadedFile(null)
    setUploadStatus("idle")
    setUploadProgress(0)
    setIpfsCid("")
    setCopied(false)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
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
              <h1 className="text-3xl font-bold text-foreground mb-2 font-[var(--font-playfair)]">Certificates</h1>
              <p className="text-muted-foreground">
                Upload and store your certificates securely on IPFS with blockchain verification.
              </p>
            </motion.div>

            <div className="max-w-2xl mx-auto space-y-6">
              {/* Upload Area */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Award className="h-5 w-5" />
                      <span>Upload Certificate</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!uploadedFile ? (
                      <motion.div
                        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                          dragActive
                            ? "border-primary bg-primary/5"
                            : "border-muted-foreground/25 hover:border-primary/50"
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={handleFileInput}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="space-y-4">
                          <motion.div
                            className="mx-auto rounded-lg bg-primary/10 p-3 w-fit"
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Upload className="h-8 w-8 text-primary" />
                          </motion.div>
                          <div>
                            <p className="text-lg font-medium text-foreground">Drop your certificate here</p>
                            <p className="text-sm text-muted-foreground mt-1">or click to browse files</p>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2">
                            <Badge variant="secondary">Images</Badge>
                            <Badge variant="secondary">PDF</Badge>
                            <Badge variant="secondary">Max 10MB</Badge>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        {/* File Preview */}
                        <motion.div
                          className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className="flex-shrink-0">
                            {uploadedFile.file.type.startsWith("image/") ? (
                              uploadedFile.preview ? (
                                <img
                                  src={uploadedFile.preview || "/placeholder.svg"}
                                  alt="Preview"
                                  className="w-16 h-16 object-cover rounded-lg"
                                />
                              ) : (
                                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                                  <ImageIcon className="h-8 w-8 text-primary" />
                                </div>
                              )
                            ) : (
                              <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-lg flex items-center justify-center">
                                <FileText className="h-8 w-8 text-red-600 dark:text-red-400" />
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">{uploadedFile.file.name}</p>
                            <p className="text-sm text-muted-foreground">{formatFileSize(uploadedFile.file.size)}</p>
                            <Badge variant="outline" className="mt-1">
                              {uploadedFile.file.type.split("/")[1].toUpperCase()}
                            </Badge>
                          </div>
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={removeFile}
                              disabled={uploadStatus === "uploading"}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </motion.div>
                        </motion.div>

                        {/* Progress Bar */}
                        <AnimatePresence>
                          {uploadStatus === "uploading" && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-2"
                            >
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">Uploading to IPFS...</span>
                                <span className="text-muted-foreground">{uploadProgress}%</span>
                              </div>
                              <Progress value={uploadProgress} className="h-2" />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Upload Button */}
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            onClick={handleUploadToIPFS}
                            disabled={uploadStatus === "uploading" || uploadStatus === "success"}
                            className="w-full bg-primary hover:bg-primary/90 transition-all duration-200"
                          >
                            {uploadStatus === "uploading" ? (
                              <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading to IPFS...
                              </>
                            ) : uploadStatus === "success" ? (
                              <>
                                <CheckCircle className="mr-2 h-4 w-4" />
                                Uploaded Successfully
                              </>
                            ) : (
                              <>
                                <Upload className="mr-2 h-4 w-4" />
                                Upload to IPFS
                              </>
                            )}
                          </Button>
                        </motion.div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Success Result */}
              <AnimatePresence>
                {uploadStatus === "success" && ipfsCid && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <Card className="glass-card bg-card/60 border-green-200 dark:border-green-800 hover:bg-card/80 transition-all duration-300">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2 text-green-700 dark:text-green-300">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 15 }}
                          >
                            <CheckCircle className="h-5 w-5" />
                          </motion.div>
                          <span>Certificate Uploaded Successfully</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800">
                          <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-2">
                            IPFS Storage Location:
                          </p>
                          <div className="flex items-center space-x-2">
                            <code className="flex-1 p-2 bg-background/50 rounded text-sm font-mono text-green-700 dark:text-green-300 break-all">
                              ipfs://{ipfsCid}
                            </code>
                            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => copyToClipboard(`ipfs://${ipfsCid}`)}
                                className="flex-shrink-0"
                              >
                                {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                              </Button>
                            </motion.div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">File Name:</span>
                            <p className="font-medium truncate">{uploadedFile?.file.name}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">File Size:</span>
                            <p className="font-medium">{uploadedFile && formatFileSize(uploadedFile.file.size)}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Upload Time:</span>
                            <p className="font-medium">{new Date().toLocaleString()}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Status:</span>
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                              Stored on IPFS
                            </Badge>
                          </div>
                        </div>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button variant="outline" onClick={resetUpload} className="w-full bg-transparent">
                            Upload Another Certificate
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Info Cards */}
              <StaggerContainer>
                <div className="grid gap-4 md:grid-cols-2">
                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 group">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-3">
                            <motion.div
                              className="rounded-lg bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                              <Award className="h-5 w-5 text-primary" />
                            </motion.div>
                            <div>
                              <h3 className="font-semibold mb-1">Secure Storage</h3>
                              <p className="text-sm text-muted-foreground">
                                Your certificates are stored on IPFS with blockchain verification for maximum security.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>

                  <StaggerItem>
                    <motion.div whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                      <Card className="glass-card bg-card/60 hover:bg-card/80 transition-all duration-300 group">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-3">
                            <motion.div
                              className="rounded-lg bg-accent/10 p-2 group-hover:bg-accent/20 transition-colors duration-300"
                              whileHover={{ scale: 1.1, rotate: -5 }}
                              transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            >
                              <File className="h-5 w-5 text-accent" />
                            </motion.div>
                            <div>
                              <h3 className="font-semibold mb-1">Permanent Access</h3>
                              <p className="text-sm text-muted-foreground">
                                Access your certificates anytime using the IPFS hash - they're permanently stored.
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </StaggerItem>
                </div>
              </StaggerContainer>
            </div>
          </main>
        </PageTransition>

        <Footer />
      </div>
    </div>
  )
}
