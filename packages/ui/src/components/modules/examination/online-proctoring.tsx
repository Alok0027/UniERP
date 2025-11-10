'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Camera, Mic, MicOff, Video, VideoOff, AlertTriangle, Shield, Eye } from 'lucide-react'
import { Button } from '../../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card'
import { Badge } from '../../ui/badge'
// Alert component not available - using custom styling
import { cn } from '../../../lib/utils'

interface ProctoringProps {
  examId: string
  studentId: string
  duration: number
  onViolation?: (type: string, severity: 'low' | 'medium' | 'high') => void
  className?: string
}

interface Violation {
  id: string
  type: string
  timestamp: Date
  severity: 'low' | 'medium' | 'high'
  description: string
}

export function OnlineProctoring({ 
  examId, 
  studentId, 
  duration, 
  onViolation,
  className 
}: ProctoringProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [violations, setViolations] = useState<Violation[]>([])
  const [cameraEnabled, setCameraEnabled] = useState(true)
  const [micEnabled, setMicEnabled] = useState(true)
  const [faceDetected, setFaceDetected] = useState(true)
  const [tabSwitches, setTabSwitches] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(duration)

  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    initializeCamera()
    setupTabSwitchDetection()
    startTimer()

    return () => {
      cleanup()
    }
  }, [])

  const initializeCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: true, 
        audio: true 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      streamRef.current = stream
      setIsRecording(true)
    } catch (error) {
      addViolation('camera_access_denied', 'high', 'Camera access denied')
    }
  }

  const setupTabSwitchDetection = () => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches(prev => prev + 1)
        addViolation('tab_switch', 'medium', 'Student switched tabs or minimized window')
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }

  const startTimer = () => {
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const addViolation = (type: string, severity: 'low' | 'medium' | 'high', description: string) => {
    const violation: Violation = {
      id: Date.now().toString(),
      type,
      timestamp: new Date(),
      severity,
      description
    }
    setViolations(prev => [...prev, violation])
    onViolation?.(type, severity)
  }

  const toggleCamera = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0]
      videoTrack.enabled = !videoTrack.enabled
      setCameraEnabled(videoTrack.enabled)
      
      if (!videoTrack.enabled) {
        addViolation('camera_disabled', 'high', 'Camera was disabled during exam')
      }
    }
  }

  const toggleMic = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0]
      audioTrack.enabled = !audioTrack.enabled
      setMicEnabled(audioTrack.enabled)
    }
  }

  const cleanup = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
    }
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive'
      case 'medium': return 'default'
      case 'low': return 'secondary'
      default: return 'default'
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Proctoring Header */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-blue-600" />
              Online Proctoring Active
            </CardTitle>
            <div className="flex items-center gap-4">
              <Badge variant={isRecording ? "default" : "destructive"}>
                {isRecording ? "Recording" : "Not Recording"}
              </Badge>
              <div className="text-lg font-mono font-medium">
                {formatTime(timeRemaining)}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Video Feed */}
            <div className="space-y-2">
              <div className="relative">
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  className="w-full h-48 bg-gray-100 rounded-lg object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    variant={cameraEnabled ? "default" : "destructive"}
                    onClick={toggleCamera}
                  >
                    {cameraEnabled ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                  </Button>
                  <Button
                    size="sm"
                    variant={micEnabled ? "default" : "destructive"}
                    onClick={toggleMic}
                  >
                    {micEnabled ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Eye className="h-4 w-4" />
                <span className={faceDetected ? "text-green-600" : "text-red-600"}>
                  {faceDetected ? "Face Detected" : "No Face Detected"}
                </span>
              </div>
            </div>

            {/* Monitoring Stats */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-blue-600">{violations.length}</div>
                  <div className="text-sm text-gray-600">Total Violations</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-medium text-orange-600">{tabSwitches}</div>
                  <div className="text-sm text-gray-600">Tab Switches</div>
                </div>
              </div>

              {violations.length > 0 && (
                <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                  <AlertTriangle className="h-4 w-4" />
                  <span>{violations.filter(v => v.severity === 'high').length} high-priority violations detected</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Violations Log */}
      {violations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Violation Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {violations.slice(-5).reverse().map((violation) => (
                <div key={violation.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <Badge variant={getSeverityColor(violation.severity) as any}>
                      {violation.severity}
                    </Badge>
                    <span className="text-sm">{violation.description}</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {violation.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
