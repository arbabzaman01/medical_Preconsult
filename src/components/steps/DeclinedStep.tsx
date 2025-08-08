"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, ArrowRight, Clock, Shield } from "lucide-react"

interface DeclinedStepProps {
  onRestart: () => void
}

export const DeclinedStep: React.FC<DeclinedStepProps> = ({ onRestart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center">
          <div className="mb-6">
            <img
              src="/placeholder.svg?height=200&width=300&text=Understanding+Medical+Team"
              alt="Medical Team"
              className="w-full h-48 object-cover rounded-xl shadow-lg"
            />
          </div>
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            We Understand
          </CardTitle>
          <CardDescription className="text-lg text-gray-600 leading-relaxed">
            No worries at all! Please let me know when you're ready to begin. We're here whenever you need us.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Benefits of completing the assessment:</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                  <Clock className="w-4 h-4 mr-1" />
                  Fast
                </Badge>
                <span className="text-gray-700">Faster, more efficient appointments</span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="bg-red-100 text-red-700">
                  <Heart className="w-4 h-4 mr-1" />
                  Personal
                </Badge>
                <span className="text-gray-700">More personalized healthcare</span>
              </div>
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  <Shield className="w-4 h-4 mr-1" />
                  Prepared
                </Badge>
                <span className="text-gray-700">Better preparation for your visit</span>
              </div>
            </div>
          </div>

          <div className="text-center space-y-4">
            <Button
              onClick={onRestart}
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Heart className="w-5 h-5 mr-2" />
              I'm Ready Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>

            <p className="text-sm text-gray-500 flex items-center justify-center">
              <Shield className="w-4 h-4 mr-2 text-green-500" />
              Your privacy is always protected
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
