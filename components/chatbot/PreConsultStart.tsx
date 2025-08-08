"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Shield, Clock, Heart, Sparkles } from "lucide-react"
// import chatbot_img from "../app/image/chatbot.svg"; 

interface PreConsultStartProps {
  onAgree: () => void
  onDecline: () => void
}

export function PreConsultStart({ onAgree, onDecline }: PreConsultStartProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>

        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          PreConsult
        </CardTitle>

        <CardDescription className="text-lg text-gray-600">Your Smart Health Assessment Partner</CardDescription>
      </div>

      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden shadow-xl">
    {/* <img src="/image/chatbot.svg" alt="AI" className="w-5 h-5" /> */}

        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-blue-700">
            <Heart className="w-4 h-4 mr-1 text-red-500" />
            Trusted Healthcare
          </Badge>
        </div>
      </div>

      {/* Features */}
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-xl">
          <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-blue-800">Secure & Private</p>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-xl">
          <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-green-800">3-5 Minutes</p>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-xl">
          <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-purple-800">AI-Powered</p>
        </div>
      </div>

      {/* Question */}
      <Card className="border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            I would like to ask you some questions before you visit the doctor.
          </h3>
          <p className="text-gray-600 mb-6">This helps us provide you with the best possible care.</p>
          <div className="bg-white p-4 rounded-lg border border-blue-200">
            <p className="text-lg font-semibold text-blue-800">Do you agree to proceed with the pre-consultation?</p>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={onAgree}
          size="lg"
          className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Yes, Let's Begin
        </Button>

        <Button
          onClick={onDecline}
          variant="outline"
          size="lg"
          className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-4 rounded-xl bg-transparent"
        >
          <XCircle className="w-5 h-5 mr-2" />
          Not Right Now
        </Button>
      </div>
    </div>
  )
}
