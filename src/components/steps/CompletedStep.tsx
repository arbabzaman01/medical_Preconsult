"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, Shield, Clock, Star, RotateCcw, Download, Calendar } from "lucide-react"

interface CompletedStepProps {
  onRestart: () => void
}

export const CompletedStep: React.FC<CompletedStepProps> = ({ onRestart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center">
          {/* Success Animation */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -inset-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -inset-6 bg-gradient-to-r from-green-300 to-emerald-400 rounded-full opacity-10 animate-pulse animation-delay-300"></div>
            </div>
          </div>

          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-4">
            Assessment Complete!
          </CardTitle>
          <CardDescription className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Thank you for taking the time to complete your pre-consultation assessment. Your responses have been{" "}
            <Badge variant="secondary" className="bg-green-100 text-green-700 mx-1">
              securely stored
            </Badge>{" "}
            and will be reviewed by your doctor.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Success Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-4 text-center">
                <Shield className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold text-green-800 mb-1">Data Encrypted & Secure</h3>

                <h3 className="font-semibold text-green-800 mb-1">Data Encrypted & Secure</h3>
                <p className="text-sm text-green-600">256-bit encryption</p>
              </CardContent>
            </Card>

            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-4 text-center">
                <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-blue-800 mb-1">Ready for Doctor Review</h3>
                <p className="text-sm text-blue-600">Instantly available</p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 bg-purple-50">
              <CardContent className="p-4 text-center">
                <Star className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold text-purple-800 mb-1">Personalized Care</h3>
                <p className="text-sm text-purple-600">Better outcomes</p>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Next Steps */}
          <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardHeader>
              <CardTitle className="text-xl text-gray-800 flex items-center">
                <Calendar className="w-6 h-6 mr-2 text-blue-600" />
                What happens next?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Doctor Review</h4>
                    <p className="text-gray-600 text-sm">
                      Your doctor will review your responses before your appointment
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Personalized Care</h4>
                    <p className="text-gray-600 text-sm">Receive more targeted and effective healthcare</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Better Outcomes</h4>
                    <p className="text-gray-600 text-sm">Improved diagnosis and treatment recommendations</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Summary
            </Button>
            <Button
              onClick={onRestart}
              variant="outline"
              size="lg"
              className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 px-8 rounded-xl hover:bg-gray-50 transition-all duration-300 bg-white"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Start New Assessment
            </Button>
          </div>

          {/* Final Message */}
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4 text-center">
              <div className="flex items-center justify-center space-x-2 text-amber-700">
                <Clock className="w-5 h-5" />
                <span className="font-medium">
                  You may now close this window or proceed to schedule your appointment.
                </span>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  )
}
