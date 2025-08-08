"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, ArrowRight, User, Calendar, Users, CheckCircle, AlertCircle, Sparkles, Star } from "lucide-react"
import { PERSONAL_QUESTIONS } from "../../config/questions"
import type { PatientContext } from "../../types"
import {
  TypewriterText,
  AnimatedGradientText,
  GlowText,
  SlideInText,
  FloatingText,
  BouncingText,
} from "../ui/CreativeText"
import { FloatingGlowImage, HolographicImage } from "../ui/ImageComponents"

interface PersonalStepProps {
  patientContext: PatientContext
  currentQuestionIndex: number
  onUpdateInfo: (field: keyof PatientContext, value: string) => void
  onNext: () => void
  onBack: () => void
  canGoBack: boolean
}

export const PersonalStep: React.FC<PersonalStepProps> = ({
  patientContext,
  currentQuestionIndex,
  onUpdateInfo,
  onNext,
  onBack,
  canGoBack,
}) => {
  const currentQuestion = PERSONAL_QUESTIONS[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / PERSONAL_QUESTIONS.length) * 100
  const currentValue = patientContext[currentQuestion.field]
  const isValid = currentQuestion.validation(currentValue)

  const getIcon = () => {
    switch (currentQuestion.field) {
      case "name":
        return User
      case "dateOfBirth":
        return Calendar
      case "gender":
        return Users
      default:
        return User
    }
  }

  const getQuestionImage = () => {
    switch (currentQuestion.field) {
      case "name":
        return "/placeholder.svg?height=120&width=120&text=👤+Personal+Identity"
      case "dateOfBirth":
        return "/placeholder.svg?height=120&width=120&text=📅+Birth+Date+Calendar"
      case "gender":
        return "/placeholder.svg?height=120&width=120&text=👥+Gender+Identity"
      default:
        return "/placeholder.svg?height=120&width=120&text=ℹ️+Information"
    }
  }

  const IconComponent = getIcon()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-32 h-32 bg-purple-200 rounded-full opacity-20 animate-float"></div>
        <div
          className="absolute top-20 right-20 w-24 h-24 bg-pink-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/3 w-28 h-28 bg-indigo-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 right-1/4 w-20 h-20 bg-rose-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <Card className="w-full max-w-4xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden relative z-10">
        <CardHeader className="relative">
          {/* Premium Header with Image */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"></div>
          </div>

          <SlideInText direction="down" className="relative z-10">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <FloatingGlowImage
                  src="/placeholder.svg?height=60&width=60&text=📝+Form"
                  alt="Personal Form"
                  className="w-12 h-12"
                  glowColor="#8b5cf6"
                />
                <div>
                  <Badge
                    variant="secondary"
                    className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-4 py-2 animate-pulse border-0"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    <TypewriterText text="Personal Information" speed={80} />
                  </Badge>
                  <div className="text-gray-600 font-semibold mt-1">
                    <BouncingText
                      text={`Step ${currentQuestionIndex + 1} of ${PERSONAL_QUESTIONS.length}`}
                      delay={50}
                    />
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">
                  <TypewriterText text="Progress" speed={100} />
                </div>
                <div className="text-2xl font-black">
                  <AnimatedGradientText colors={["#8b5cf6", "#ec4899", "#f59e0b"]}>
                    {Math.round(progress)}%
                  </AnimatedGradientText>
                </div>
              </div>
            </div>
            <Progress value={progress} className="h-3 animate-pulse bg-gradient-to-r from-purple-200 to-pink-200" />
          </SlideInText>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Enhanced Completed Information Summary */}
          {currentQuestionIndex > 0 && (
            <SlideInText direction="left">
              <Card className="border-0 bg-gradient-to-br from-green-50 to-emerald-50 hover:shadow-xl transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-100/30 to-emerald-100/30 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-center mb-4">
                    <FloatingGlowImage
                      src="/placeholder.svg?height=40&width=40&text=✅+Complete"
                      alt="Completed"
                      className="w-8 h-8 mr-3"
                      glowColor="#10b981"
                    />
                    <h3 className="text-lg font-bold text-green-800">
                      <GlowText glowColor="#10b981">Your Information</GlowText>
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {patientContext.name && (
                      <div className="flex items-center space-x-3 p-3 bg-white/80 rounded-xl animate-slide-up">
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          <User className="w-3 h-3 mr-1" />
                          Name
                        </Badge>
                        <span className="text-gray-700 font-bold">
                          <TypewriterText text={patientContext.name} speed={50} />
                        </span>
                      </div>
                    )}
                    {patientContext.dateOfBirth && (
                      <div
                        className="flex items-center space-x-3 p-3 bg-white/80 rounded-xl animate-slide-up"
                        style={{ animationDelay: "0.2s" }}
                      >
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          <Calendar className="w-3 h-3 mr-1" />
                          DOB
                        </Badge>
                        <span className="text-gray-700 font-bold">
                          <TypewriterText text={patientContext.dateOfBirth} speed={50} />
                        </span>
                      </div>
                    )}
                    {patientContext.gender && (
                      <div
                        className="flex items-center space-x-3 p-3 bg-white/80 rounded-xl animate-slide-up"
                        style={{ animationDelay: "0.4s" }}
                      >
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-300">
                          <Users className="w-3 h-3 mr-1" />
                          Gender
                        </Badge>
                        <span className="text-gray-700 font-bold capitalize">
                          <TypewriterText text={patientContext.gender} speed={50} />
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </SlideInText>
          )}

          <Separator className="animate-shimmer bg-gradient-to-r from-transparent via-purple-300 to-transparent h-px" />

          {/* Enhanced Current Question */}
          <SlideInText direction="up">
            <Card className="border-0 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-100/30 via-pink-100/30 to-indigo-100/30 animate-gradient-x"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"></div>

              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-6">
                  <div className="flex-shrink-0">
                    <HolographicImage src={getQuestionImage()} alt="Question Visual" className="w-20 h-20" />
                  </div>
                  <FloatingText>
                    <div className="bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 p-4 rounded-2xl shadow-2xl">
                      <IconComponent className="w-10 h-10 text-white animate-pulse" />
                    </div>
                  </FloatingText>
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-gray-800 mb-2">
                      <AnimatedGradientText colors={["#8b5cf6", "#ec4899", "#6366f1", "#f59e0b"]}>
                        {currentQuestion.label}
                      </AnimatedGradientText>
                    </CardTitle>
                    <CardDescription className="text-lg">
                      <TypewriterText text="Please provide accurate information for personalized care" speed={40} />
                    </CardDescription>
                    <div className="flex items-center mt-2 space-x-2">
                      <Star className="w-4 h-4 text-yellow-500 animate-pulse" />
                      <span className="text-sm text-gray-600 font-medium">Required for optimal healthcare</span>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 relative z-10">
                {currentQuestion.type === "radio" && currentQuestion.field === "gender" ? (
                  <RadioGroup
                    value={patientContext.gender}
                    onValueChange={(value) => onUpdateInfo("gender", value)}
                    className="grid grid-cols-2 gap-4"
                  >
                    {[
                      { value: "male", label: "Male", emoji: "👨", color: "blue" },
                      { value: "female", label: "Female", emoji: "👩", color: "pink" },
                      { value: "other", label: "Other", emoji: "🧑", color: "purple" },
                      { value: "prefer-not-to-say", label: "Prefer not to say", emoji: "🤐", color: "gray" },
                    ].map((option, index) => (
                      <div
                        key={option.value}
                        className="animate-fade-in-scale"
                        style={{ animationDelay: `${index * 0.1}s` }}
                      >
                        <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                        <Label
                          htmlFor={option.value}
                          className={`cursor-pointer flex items-center justify-between p-4 border-2 rounded-2xl transition-all duration-300 hover-lift group ${
                            patientContext.gender === option.value
                              ? `border-${option.color}-400 bg-${option.color}-50 shadow-lg`
                              : "border-gray-200 hover:border-purple-300 hover:bg-purple-50"
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{option.emoji}</span>
                            <span className="font-bold text-lg group-hover:text-purple-700 transition-colors">
                              {option.label}
                            </span>
                          </div>
                          {patientContext.gender === option.value && (
                            <CheckCircle className="w-6 h-6 text-purple-500 animate-bounce" />
                          )}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                ) : (
                  <div className="space-y-4">
                    <Label
                      htmlFor={currentQuestion.field}
                      className="text-lg font-bold text-gray-700 flex items-center"
                    >
                      <GlowText glowColor="#8b5cf6">{currentQuestion.label}</GlowText>
                      <Star className="w-4 h-4 text-yellow-500 ml-2 animate-pulse" />
                    </Label>
                    <div className="relative">
                      <Input
                        id={currentQuestion.field}
                        value={currentValue}
                        onChange={(e) => onUpdateInfo(currentQuestion.field, e.target.value)}
                        placeholder={currentQuestion.placeholder}
                        className={`text-xl p-6 pr-16 rounded-2xl border-3 transition-all duration-300 ${
                          currentValue
                            ? isValid
                              ? "border-green-400 bg-green-50 shadow-lg animate-pulse"
                              : "border-red-400 bg-red-50 shadow-lg animate-pulse"
                            : "border-gray-300 hover:border-purple-400 focus:border-purple-500"
                        }`}
                      />
                      {currentValue && (
                        <div className="absolute right-6 top-1/2 transform -translate-y-1/2">
                          {isValid ? (
                            <CheckCircle className="w-8 h-8 text-green-500 animate-bounce" />
                          ) : (
                            <AlertCircle className="w-8 h-8 text-red-500 animate-pulse" />
                          )}
                        </div>
                      )}
                    </div>
                    {currentQuestion.field === "dateOfBirth" && (
                      <div className="flex items-center space-x-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-xl">
                        <FloatingGlowImage
                          src="/placeholder.svg?height=20&width=20&text=💡"
                          alt="Tip"
                          className="w-5 h-5"
                          glowColor="#3b82f6"
                        />
                        <TypewriterText text="Please use DD/MM/YYYY format (e.g., 15/03/1990)" speed={30} />
                      </div>
                    )}
                    {currentValue && !isValid && (
                      <Alert variant="destructive" className="animate-bounce-in border-red-300 bg-red-50">
                        <AlertCircle className="h-5 w-5 animate-pulse" />
                        <AlertDescription className="text-lg font-medium">
                          <TypewriterText text={currentQuestion.errorMessage} speed={50} />
                        </AlertDescription>
                      </Alert>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </SlideInText>

          {/* Enhanced Navigation */}
          <SlideInText direction="up" delay={400}>
            <div className="flex justify-between pt-6">
              <Button
                onClick={onBack}
                variant="outline"
                size="lg"
                disabled={!canGoBack}
                className="border-3 border-gray-300 hover:border-gray-400 text-gray-700 font-bold py-4 px-8 rounded-2xl bg-white hover-lift group shadow-lg"
              >
                <ArrowLeft className="w-6 h-6 mr-3 group-hover:animate-bounce" />
                <TypewriterText text="Back" speed={100} />
              </Button>

              <Button
                onClick={onNext}
                disabled={!isValid}
                size="lg"
                className="bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 hover:from-purple-600 hover:via-pink-600 hover:to-indigo-600 text-white font-bold py-4 px-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center">
                  <GlowText glowColor="#ffffff">
                    {currentQuestionIndex === 2 ? "Continue to Medical Questions" : "Next Question"}
                  </GlowText>
                  <ArrowRight className="w-6 h-6 ml-3 group-hover:animate-bounce" />
                </div>
              </Button>
            </div>
          </SlideInText>

          {/* Enhanced Progress Dots */}
          <SlideInText direction="up" delay={600}>
            <div className="flex justify-center space-x-3 pt-6">
              {PERSONAL_QUESTIONS.map((_, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-500 ${
                    index < currentQuestionIndex
                      ? "w-4 h-4 bg-green-500 animate-pulse"
                      : index === currentQuestionIndex
                        ? "w-6 h-6 bg-purple-500 animate-bounce"
                        : "w-4 h-4 bg-gray-300 hover:bg-gray-400"
                  } rounded-full`}
                >
                  {index === currentQuestionIndex && (
                    <div className="absolute -inset-2 bg-purple-400 rounded-full opacity-30 animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
          </SlideInText>
        </CardContent>
      </Card>
    </div>
  )
}
