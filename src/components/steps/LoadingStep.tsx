"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Shield, Database, Mail, CheckCircle, Loader2 } from "lucide-react"
import { useState, useEffect } from "react"

interface LoadingStepProps {
  progress: number
}

export const LoadingStep: React.FC<LoadingStepProps> = ({ progress }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [loadingProgress, setLoadingProgress] = useState(0)

  const steps = [
    { icon: Database, text: "Saving your responses", delay: 0 },
    { icon: Shield, text: "Encrypting sensitive data", delay: 800 },
    { icon: Mail, text: "Notifying healthcare provider", delay: 1600 },
    { icon: CheckCircle, text: "Finalizing assessment", delay: 2400 },
  ]

  useEffect(() => {
    const timers = steps.map((step, index) => setTimeout(() => setCurrentStep(index + 1), step.delay))
    return () => timers.forEach(clearTimeout)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 95) return 95
        return prev + Math.random() * 10
      })
    }, 200)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <Loader2 className="w-10 h-10 text-white animate-spin" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Processing Your Assessment
          </CardTitle>
          <CardDescription className="text-lg text-gray-600">
            Please wait while we securely save your information
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Overall Progress</span>
              <span className="font-semibold text-blue-600">{Math.round(loadingProgress)}%</span>
            </div>
            <Progress value={loadingProgress} className="h-3" />
          </div>

          {/* Processing Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => {
              const IconComponent = step.icon
              const isActive = currentStep > index
              const isCurrent = currentStep === index + 1

              return (
                <div
                  key={index}
                  className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-500 ${
                    isActive
                      ? "bg-green-50 border-2 border-green-200"
                      : isCurrent
                        ? "bg-blue-50 border-2 border-blue-200"
                        : "bg-gray-50 border-2 border-gray-200"
                  }`}
                >
                  <div
                    className={`p-3 rounded-lg transition-all ${
                      isActive
                        ? "bg-green-500 text-white"
                        : isCurrent
                          ? "bg-blue-500 text-white"
                          : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <span
                      className={`font-medium ${
                        isActive ? "text-green-800" : isCurrent ? "text-blue-800" : "text-gray-600"
                      }`}
                    >
                      {step.text}
                    </span>
                  </div>
                  <div>
                    {isActive ? (
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Complete
                      </Badge>
                    ) : isCurrent ? (
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                        Processing
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-500">
                        Pending
                      </Badge>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Security Notice */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-semibold text-green-800">Your data is encrypted and secure</p>
                  <p className="text-sm text-green-600">256-bit encryption • HIPAA compliant • No third-party access</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  )
}
