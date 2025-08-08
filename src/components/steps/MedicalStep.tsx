"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, Stethoscope, AlertCircle, CheckCircle, Save } from "lucide-react"
import type { MedicalQuestion } from "../../types"

interface MedicalStepProps {
  selectedQuestions: MedicalQuestion[]
  currentQuestionIndex: number
  currentInput: string
  onInputChange: (value: string) => void
  onNext: () => void
  onBack: () => void
  isLoading: boolean
}

export const MedicalStep: React.FC<MedicalStepProps> = ({
  selectedQuestions,
  currentQuestionIndex,
  currentInput,
  onInputChange,
  onNext,
  onBack,
  isLoading,
}) => {
  if (selectedQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
            <CardTitle className="text-lg font-semibold text-gray-700 mb-2">
              Preparing Your Medical Assessment
            </CardTitle>
            <CardDescription>Please wait while we customize your questions...</CardDescription>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQuestion = selectedQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / selectedQuestions.length) * 100
  const isValid = currentInput.trim().length > 0
  const isLastQuestion = currentQuestionIndex === selectedQuestions.length - 1

  const getCategoryColor = () => {
    switch (currentQuestion.category) {
      case "symptoms":
        return "bg-red-100 text-red-700 border-red-200"
      case "medical_history":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "lifestyle":
        return "bg-green-100 text-green-700 border-green-200"
      default:
        return "bg-amber-100 text-amber-700 border-amber-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <img
                src="/placeholder.svg?height=60&width=60&text=Health"
                alt="Health Assessment"
                className="w-12 h-12 rounded-lg shadow-md"
              />
              <div>
                <Badge variant="secondary" className="bg-green-100 text-green-700 mb-1">
                  Medical Assessment
                </Badge>
                <div className="text-sm text-gray-600">
                  Question {currentQuestionIndex + 1} of {selectedQuestions.length}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500">Progress</div>
              <div className="text-lg font-bold text-green-600">{Math.round(progress)}%</div>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Question Category */}
          <div className="flex justify-center">
            <Badge variant="outline" className={getCategoryColor()}>
              {currentQuestion.category.replace("_", " ").toUpperCase()}
            </Badge>
          </div>

          <Separator />

          {/* Current Question */}
          <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg flex-shrink-0">
                  <Stethoscope className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      Question {currentQuestionIndex + 1}
                    </Badge>
                    {currentInput.trim() && (
                      <Badge variant="outline" className="bg-white text-green-700 border-green-300">
                        <Save className="w-3 h-3 mr-1" />
                        Saved
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl text-gray-800 leading-relaxed">{currentQuestion.question}</CardTitle>
                  <CardDescription>Please provide accurate information to help your doctor</CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {currentQuestion.type === "scale" ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-semibold text-gray-700">
                      Pain Level: {currentInput || "1"} / 10
                    </Label>
                    {currentInput && (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Level {currentInput}
                      </Badge>
                    )}
                  </div>
                  <Input
                    type="range"
                    min="1"
                    max="10"
                    value={currentInput || "1"}
                    onChange={(e) => onInputChange(e.target.value)}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>1 - No Pain</span>
                    <span>5 - Moderate</span>
                    <span>10 - Severe Pain</span>
                  </div>
                </div>
              ) : currentQuestion.type === "boolean" ? (
                <RadioGroup value={currentInput} onValueChange={onInputChange} className="space-y-3">
                  {[
                    { value: "yes", label: "Yes", description: "I have experienced this" },
                    { value: "no", label: "No", description: "I have not experienced this" },
                  ].map((option) => (
                    <div key={option.value} className="flex items-center space-x-3">
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label
                        htmlFor={option.value}
                        className={`cursor-pointer flex-1 p-4 border-2 rounded-lg transition-all ${
                          currentInput === option.value
                            ? "border-green-400 bg-green-50"
                            : "border-gray-200 hover:border-green-300 hover:bg-green-50"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-semibold text-lg">{option.label}</div>
                            <div className="text-sm text-gray-600">{option.description}</div>
                          </div>
                          {currentInput === option.value && <CheckCircle className="w-5 h-5 text-green-500" />}
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-semibold text-gray-700">Your Answer:</Label>
                    {currentInput.trim() && (
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {currentInput.trim().length} characters
                      </Badge>
                    )}
                  </div>
                  <Textarea
                    value={currentInput}
                    onChange={(e) => onInputChange(e.target.value)}
                    placeholder="Please provide your answer in detail..."
                    className="min-h-32 text-lg p-4 border-2 border-gray-200 rounded-xl focus:border-green-400 focus:ring-green-400 resize-none"
                  />
                  <p className="text-sm text-gray-500">
                    💡 Tip: Provide as much detail as possible to help your doctor understand your situation better.
                  </p>
                </div>
              )}

              {/* Validation Message */}
              {!isValid && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>Please provide an answer before continuing.</AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-between pt-4">
            <Button
              onClick={onBack}
              variant="outline"
              size="lg"
              disabled={isLoading}
              className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-xl bg-white"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </Button>

            <Button
              onClick={onNext}
              disabled={!isValid || isLoading}
              size="lg"
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Saving...
                </>
              ) : isLastQuestion ? (
                "Submit All Responses"
              ) : (
                <>
                  Next Question
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </div>

          {/* Progress Dots */}
          <div className="flex justify-center space-x-2 pt-4">
            {selectedQuestions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  index < currentQuestionIndex
                    ? "bg-green-500"
                    : index === currentQuestionIndex
                      ? "bg-blue-500"
                      : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
