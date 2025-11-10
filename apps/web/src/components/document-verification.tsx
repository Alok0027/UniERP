'use client'

import { useState, useRef } from 'react'
import { Button, Card, CardContent, CardHeader, CardTitle } from '@college-erp/ui'
import { Upload, Camera, FileText, CheckCircle, XCircle, Eye, Loader2, Scan, AlertTriangle } from 'lucide-react'

interface DocumentVerificationProps {
  onVerificationComplete?: (result: any) => void
  allowedDocuments?: string[]
  className?: string
}

interface VerificationResult {
  documentType: string
  isValid: boolean
  confidence: number
  extractedData: Record<string, any>
  issues: string[]
}

export default function DocumentVerification({ 
  onVerificationComplete, 
  allowedDocuments = ['aadhaar', 'marksheet', 'passport'],
  className = '' 
}: DocumentVerificationProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null)
  const [documentType, setDocumentType] = useState<string>('')
  const [showCamera, setShowCamera] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault()
  }

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file)
      
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'environment' // Use back camera on mobile
        } 
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        setShowCamera(true)
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
      alert('Unable to access camera. Please use file upload instead.')
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      const context = canvas.getContext('2d')
      
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      
      if (context) {
        context.drawImage(video, 0, 0)
        
        // Convert to blob and create file
        canvas.toBlob((blob) => {
          if (blob) {
            const file = new File([blob], 'captured-document.jpg', { type: 'image/jpeg' })
            setSelectedFile(file)
            setPreview(canvas.toDataURL())
            stopCamera()
          }
        }, 'image/jpeg', 0.9)
      }
    }
  }

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream
      stream.getTracks().forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setShowCamera(false)
  }

  const verifyDocument = async () => {
    if (!selectedFile || !documentType) {
      alert('Please select a file and document type')
      return
    }

    setIsVerifying(true)
    setVerificationResult(null)

    try {
      // Convert file to base64
      const reader = new FileReader()
      reader.onload = async (e) => {
        const base64Data = e.target?.result as string
        
        // Call AI verification API
        const response = await fetch('/api/ai/verify-document', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            imageData: base64Data,
            documentType: documentType
          })
        })

        const data = await response.json()
        
        if (data.success) {
          setVerificationResult(data.result)
          onVerificationComplete?.(data.result)
        } else {
          throw new Error(data.error || 'Verification failed')
        }
      }
      
      reader.readAsDataURL(selectedFile)
    } catch (error) {
      console.error('Verification error:', error)
      alert('Document verification failed. Please try again.')
    } finally {
      setIsVerifying(false)
    }
  }

  const resetVerification = () => {
    setSelectedFile(null)
    setPreview(null)
    setVerificationResult(null)
    setDocumentType('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      <Card className="border-gray-200">
        <CardHeader>
          <CardTitle className="text-gray-900 flex items-center">
            <Scan className="h-5 w-5 mr-2 text-blue-600" />
            AI Document Verification
          </CardTitle>
          <p className="text-gray-600">Upload or capture documents for AI-powered verification and data extraction</p>
        </CardHeader>
        <CardContent>
          {!showCamera ? (
            <div className="space-y-6">
              {/* Document Type Selection */}
              <div>
                <label className="block text-sm font-normal text-gray-700 mb-2">
                  Document Type
                </label>
                <select
                  value={documentType}
                  onChange={(e) => setDocumentType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select document type</option>
                  {allowedDocuments.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload Area */}
              {!preview && (
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors"
                >
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-normal text-gray-900 mb-2">
                    Upload Document
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Drag and drop your document here, or click to browse
                  </p>
                  <div className="flex justify-center space-x-4">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Choose File
                    </Button>
                    <Button
                      onClick={startCamera}
                      variant="outline"
                      className="border-gray-300"
                    >
                      <Camera className="h-4 w-4 mr-2" />
                      Use Camera
                    </Button>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              )}

              {/* Preview */}
              {preview && !verificationResult && (
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={preview}
                      alt="Document preview"
                      className="w-full max-w-md mx-auto rounded-lg shadow-md"
                    />
                  </div>
                  <div className="flex justify-center space-x-4">
                    <Button
                      onClick={verifyDocument}
                      disabled={isVerifying || !documentType}
                      className="bg-green-600 hover:bg-green-700 text-white"
                    >
                      {isVerifying ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Verify Document
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={resetVerification}
                      variant="outline"
                      className="border-gray-300"
                    >
                      Reset
                    </Button>
                  </div>
                </div>
              )}

              {/* Verification Result */}
              {verificationResult && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Document Preview */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Document</h3>
                      <img
                        src={preview!}
                        alt="Verified document"
                        className="w-full rounded-lg shadow-md"
                      />
                    </div>

                    {/* Verification Results */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Verification Results</h3>
                      
                      {/* Status */}
                      <div className="mb-4">
                        <div className={`flex items-center p-3 rounded-lg ${
                          verificationResult.isValid 
                            ? 'bg-green-50 text-green-800' 
                            : 'bg-red-50 text-red-800'
                        }`}>
                          {verificationResult.isValid ? (
                            <CheckCircle className="h-5 w-5 mr-2" />
                          ) : (
                            <XCircle className="h-5 w-5 mr-2" />
                          )}
                          <div>
                            <div className="font-normal">
                              {verificationResult.isValid ? 'Document Verified' : 'Verification Failed'}
                            </div>
                            <div className="text-sm">
                              Confidence: {verificationResult.confidence}%
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Extracted Data */}
                      {Object.keys(verificationResult.extractedData).length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-normal text-gray-900 mb-2">Extracted Information</h4>
                          <div className="space-y-2">
                            {Object.entries(verificationResult.extractedData).map(([key, value]) => (
                              <div key={key} className="flex justify-between py-1 border-b border-gray-100">
                                <span className="text-sm text-gray-600 capitalize">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}:
                                </span>
                                <span className="text-sm font-normal text-gray-900">
                                  {String(value)}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Issues */}
                      {verificationResult.issues.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-normal text-gray-900 mb-2 flex items-center">
                            <AlertTriangle className="h-4 w-4 mr-1 text-yellow-500" />
                            Issues Found
                          </h4>
                          <ul className="space-y-1">
                            {verificationResult.issues.map((issue, index) => (
                              <li key={index} className="text-sm text-yellow-700 bg-yellow-50 p-2 rounded">
                                {issue}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex space-x-3">
                        <Button
                          onClick={resetVerification}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                        >
                          Verify Another
                        </Button>
                        {verificationResult.isValid && (
                          <Button
                            variant="outline"
                            className="flex-1 border-green-300 text-green-700 hover:bg-green-50"
                          >
                            Accept & Save
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Camera Interface */
            <div className="space-y-4">
              <div className="relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full max-w-md mx-auto rounded-lg shadow-md"
                />
                <canvas ref={canvasRef} className="hidden" />
              </div>
              <div className="flex justify-center space-x-4">
                <Button
                  onClick={capturePhoto}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Capture
                </Button>
                <Button
                  onClick={stopCamera}
                  variant="outline"
                  className="border-gray-300"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
