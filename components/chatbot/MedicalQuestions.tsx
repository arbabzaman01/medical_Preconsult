"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, ArrowRight, Stethoscope } from "lucide-react"
import { MEDICAL_QUESTIONS } from "@/constants/questions"
import type { MedicalResponse } from "@/types"

interface MedicalQuestionsProps {
  responses: MedicalResponse[]
  onUpdate: (responses: MedicalResponse[]) => void
  onNext: () => void
  onBack: () => void
}

export function MedicalQuestions({ responses, onUpdate, onNext, onBack }: MedicalQuestionsProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedQuestions, setSelectedQuestions] = useState<typeof MEDICAL_QUESTIONS>([])
  const [currentAnswer, setCurrentAnswer] = useState("")

  useEffect(() => {
    // Select 5 random questions
    const shuffled = [...MEDICAL_QUESTIONS].sort(() => 0.5 - Math.random())
    setSelectedQuestions(shuffled.slice(0, 5))
  }, [])

  useEffect(() => {
    // Load existing answer for current question
    const existingResponse = responses.find((r) => r.questionId === selectedQuestions[currentQuestionIndex]?.id)
    setCurrentAnswer(existingResponse?.answer || "")
  }, [currentQuestionIndex, responses, selectedQuestions])

  const currentQuestion = selectedQuestions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / selectedQuestions.length) * 100
  const isValid = currentAnswer.trim().length > 0
  const isLastQuestion = currentQuestionIndex === selectedQuestions.length - 1

  const handleNext = () => {
    // Save current answer
    const newResponses = [...responses]
    const existingIndex = newResponses.findIndex((r) => r.questionId === currentQuestion.id)

    const response: MedicalResponse = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      answer: currentAnswer,
      type: currentQuestion.type,
    }

    if (existingIndex >= 0) {
      newResponses[existingIndex] = response
    } else {
      newResponses.push(response)
    }

    onUpdate(newResponses)

    if (isLastQuestion) {
      onNext()
    } else {
      setCurrentQuestionIndex((prev) => prev + 1)
      setCurrentAnswer("")
    }
  }

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    } else {
      onBack()
    }
  }

  if (selectedQuestions.length === 0) {
    return (
      <div className="p-6 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Preparing your medical assessment...</p>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-green-100 text-green-700">
            Medical Assessment
          </Badge>
          <span className="text-sm text-gray-600">
            Question {currentQuestionIndex + 1} of {selectedQuestions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-br from-green-500 to-emerald-500 p-3 rounded-xl shadow-lg">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl text-gray-800">{currentQuestion.question}</CardTitle>
              <p className="text-gray-600">Please provide accurate information</p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {currentQuestion.type === "scale" ? (
            <div className="space-y-4">
              <Label className="text-lg font-semibold text-gray-700">Pain Level: {currentAnswer || "1"} / 10</Label>
              <Input
                type="range"
                min="1"
                max="10"
                value={currentAnswer || "1"}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-gray-500">
                <span>1 - No Pain</span>
                <span>5 - Moderate</span>
                <span>10 - Severe Pain</span>
              </div>
            </div>
          ) : currentQuestion.type === "boolean" ? (
            <RadioGroup value={currentAnswer} onValueChange={setCurrentAnswer} className="space-y-3">
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="yes" id="yes" />
                <Label
                  htmlFor="yes"
                  className="cursor-pointer flex-1 p-4 border-2 border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50"
                >
                  <div className="font-semibold text-lg">Yes</div>
                  <div className="text-sm text-gray-600">I have experienced this</div>
                </Label>
              </div>
              <div className="flex items-center space-x-3">
                <RadioGroupItem value="no" id="no" />
                <Label
                  htmlFor="no"
                  className="cursor-pointer flex-1 p-4 border-2 border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50"
                >
                  <div className="font-semibold text-lg">No</div>
                  <div className="text-sm text-gray-600">I have not experienced this</div>
                </Label>
              </div>
            </RadioGroup>
          ) : (
            <div className="space-y-2">
              <Label className="text-lg font-semibold text-gray-700">Your Answer:</Label>
              <Textarea
                value={currentAnswer}
                onChange={(e) => setCurrentAnswer(e.target.value)}
                placeholder="Please provide your answer in detail..."
                className="min-h-32 text-lg p-4 border-2 border-gray-200 rounded-xl focus:border-green-400 resize-none"
              />
              <p className="text-sm text-gray-500">
                💡 Tip: Provide as much detail as possible to help your doctor understand your situation better.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          onClick={handleBack}
          variant="outline"
          size="lg"
          className="border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-xl bg-transparent"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>

        <Button
          onClick={handleNext}
          disabled={!isValid}
          size="lg"
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
        >
          {isLastQuestion ? "Submit All Responses" : "Next Question"}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center space-x-2">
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
    </div>
  )
}
