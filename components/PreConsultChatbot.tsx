"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Heart, Sparkles, MessageSquare, CheckCircle, XCircle, Shield, Clock, User } from "lucide-react"
import { getRandomQuestions, savePatientResponses, type MedicalQuestion } from "../utils/chatbotUtils"

interface ChatbotState {
  currentStep: string
  currentQuestionIndex: number
  patientContext: PatientContext
  responses: QuestionResponse[]
  isLoading: boolean
}

interface PatientContext {
  name: string
  dateOfBirth: string
  gender: string
}

interface QuestionResponse {
  question: string
  answer: string
  questionId: string
}

const PreConsultChatbot: React.FC = () => {
  const [state, setState] = useState<ChatbotState>({
    currentStep: "consent",
    currentQuestionIndex: 0,
    patientContext: { name: "", dateOfBirth: "", gender: "" },
    responses: [],
    isLoading: false,
  })

  const [currentInput, setCurrentInput] = useState<string>("")
  const [selectedQuestions, setSelectedQuestions] = useState<MedicalQuestion[]>([])

  useEffect(() => {
    if (state.currentStep === "medical" && selectedQuestions.length === 0) {
      setSelectedQuestions(getRandomQuestions(5))
    }
  }, [state.currentStep, selectedQuestions.length])

  const handleConsent = (agreed: boolean) => {
    if (agreed) {
      setState((prev) => ({ ...prev, currentStep: "personal" }))
    } else {
      setState((prev) => ({ ...prev, currentStep: "declined" }))
    }
  }

  const handlePersonalInfo = (field: keyof PatientContext, value: string) => {
    setState((prev) => ({
      ...prev,
      patientContext: { ...prev.patientContext, [field]: value },
    }))
  }

  const proceedToNextPersonalQuestion = () => {
    const { name, dateOfBirth, gender } = state.patientContext

    if (state.currentQuestionIndex === 0 && name) {
      setState((prev) => ({ ...prev, currentQuestionIndex: 1 }))
    } else if (state.currentQuestionIndex === 1 && dateOfBirth) {
      setState((prev) => ({ ...prev, currentQuestionIndex: 2 }))
    } else if (state.currentQuestionIndex === 2 && gender) {
      setState((prev) => ({
        ...prev,
        currentStep: "medical",
        currentQuestionIndex: 0,
      }))
    }
  }

  const handleMedicalResponse = () => {
    if (!currentInput.trim()) return

    const currentQuestion = selectedQuestions[state.currentQuestionIndex]
    const newResponse: QuestionResponse = {
      question: currentQuestion.question,
      answer: currentInput,
      questionId: currentQuestion.id,
    }

    setState((prev) => ({
      ...prev,
      responses: [...prev.responses, newResponse],
    }))

    setCurrentInput("")

    if (state.currentQuestionIndex < selectedQuestions.length - 1) {
      setState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }))
    } else {
      handleSubmitResponses()
    }
  }

  const handleSubmitResponses = async () => {
    setState((prev) => ({ ...prev, isLoading: true }))

    try {
      await savePatientResponses({
        patientContext: state.patientContext,
        userResponses: state.responses,
      })

      setState((prev) => ({
        ...prev,
        currentStep: "completed",
        isLoading: false,
      }))
    } catch (error) {
      console.error("Error saving responses:", error)
      setState((prev) => ({ ...prev, isLoading: false }))
    }
  }

  const renderConsentStep = () => (
    <div className="consent-container">
      <div className="hero-section">
        <div className="hero-image">
          <img
            src="/placeholder.svg?height=250&width=400&text=Doctor+Consultation"
            alt="Doctor Consultation"
            className="hero-img"
          />
          <div className="hero-overlay">
            <div className="floating-badge">
              <Heart className="w-4 h-4 text-red-500" />
              <span className="text-sm font-medium">Trusted Healthcare</span>
            </div>
          </div>
        </div>

        <div className="hero-content">
          <div className="brand-header">
            <div className="brand-icon">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
            <h1 className="brand-title">
              Pre<span className="text-gradient">Consult</span>
            </h1>
          </div>

          <div className="welcome-text">
            <h2 className="main-heading">
              Welcome to Your <span className="highlight-text">Smart Health</span> Assessment
            </h2>
            <p className="sub-heading">
              I would like to ask you some questions before you visit the doctor. This helps us provide you with the
              best possible care.
            </p>
          </div>

          <div className="consent-question">
            <div className="question-card">
              <MessageSquare className="w-6 h-6 text-blue-500 mb-2" />
              <p className="question-text">Do you agree to proceed with the pre-consultation?</p>
            </div>
          </div>

          <div className="action-buttons">
            <Button onClick={() => handleConsent(true)} className="consent-btn consent-yes" size="lg">
              <CheckCircle className="w-5 h-5 mr-2" />
              Yes, Let's Begin
            </Button>
            <Button onClick={() => handleConsent(false)} variant="outline" className="consent-btn consent-no" size="lg">
              <XCircle className="w-5 h-5 mr-2" />
              Not Right Now
            </Button>
          </div>

          <div className="trust-indicators">
            <div className="trust-item">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Secure & Private</span>
            </div>
            <div className="trust-item">
              <Clock className="w-4 h-4 text-blue-500" />
              <span>Takes 3-5 minutes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderDeclinedStep = () => (
    <div className="declined-container">
      <div className="declined-content">
        <div className="declined-image">
          <img src="/placeholder.svg?height=150&width=200&text=Medical+Team" alt="Medical Team" className="team-img" />
        </div>
        <div className="declined-text">
          <h2 className="declined-title">We Understand</h2>
          <p className="declined-message">
            No worries at all! Please let me know when you're ready to begin. We're here whenever you need us.
          </p>
          <Button
            onClick={() => setState((prev) => ({ ...prev, currentStep: "consent", currentQuestionIndex: 0 }))}
            className="ready-btn"
          >
            I'm Ready Now
          </Button>
        </div>
      </div>
    </div>
  )

  const renderPersonalStep = () => {
    const questions = [
      {
        field: "name" as keyof PatientContext,
        label: "What's your name?",
        placeholder: "Enter your full name",
        icon: User,
      },
      {
        field: "dateOfBirth" as keyof PatientContext,
        label: "What's your date of birth?",
        placeholder: "DD/MM/YYYY",
        icon: User,
      },
      { field: "gender" as keyof PatientContext, label: "What's your gender?", placeholder: "", icon: User },
    ]

    const currentQuestion = questions[state.currentQuestionIndex]
    const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100

    return (
      <div className="personal-container">
        <div className="personal-header">
          <div className="step-indicator">
            <Badge variant="secondary" className="step-badge">
              Personal Information
            </Badge>
            <span className="step-counter">
              Step {state.currentQuestionIndex + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="progress-bar" />
        </div>

        <div className="question-section">
          <div className="question-header">
            <div className="question-icon">
              <currentQuestion.icon className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="question-title">{currentQuestion.label}</h3>
          </div>

          <div className="input-section">
            {currentQuestion.field === "gender" ? (
              <RadioGroup
                value={state.patientContext.gender}
                onValueChange={(value) => handlePersonalInfo("gender", value)}
                className="gender-options"
              >
                <div className="radio-option">
                  <RadioGroupItem value="male" id="male" />
                  <Label htmlFor="male" className="radio-label">
                    Male
                  </Label>
                </div>
                <div className="radio-option">
                  <RadioGroupItem value="female" id="female" />
                  <Label htmlFor="female" className="radio-label">
                    Female
                  </Label>
                </div>
                <div className="radio-option">
                  <RadioGroupItem value="other" id="other" />
                  <Label htmlFor="other" className="radio-label">
                    Other
                  </Label>
                </div>
                <div className="radio-option">
                  <RadioGroupItem value="prefer-not-to-say" id="prefer-not-to-say" />
                  <Label htmlFor="prefer-not-to-say" className="radio-label">
                    Prefer not to say
                  </Label>
                </div>
              </RadioGroup>
            ) : (
              <Input
                value={state.patientContext[currentQuestion.field]}
                onChange={(e) => handlePersonalInfo(currentQuestion.field, e.target.value)}
                placeholder={currentQuestion.placeholder}
                className="personal-input"
              />
            )}
          </div>

          <Button
            onClick={proceedToNextPersonalQuestion}
            disabled={!state.patientContext[currentQuestion.field]}
            className="continue-btn"
            size="lg"
          >
            {state.currentQuestionIndex === 2 ? "Continue to Medical Questions" : "Next Question"}
          </Button>
        </div>
      </div>
    )
  }

  const renderMedicalStep = () => {
    if (selectedQuestions.length === 0) return null

    const currentQuestion = selectedQuestions[state.currentQuestionIndex]
    const progress = ((state.currentQuestionIndex + 1) / selectedQuestions.length) * 100

    return (
      <div className="medical-container">
        <div className="medical-header">
          <div className="medical-image">
            <img
              src="/placeholder.svg?height=120&width=120&text=Health+Checkup"
              alt="Health Checkup"
              className="checkup-img"
            />
          </div>
          <div className="medical-info">
            <Badge variant="outline" className="medical-badge">
              Medical Assessment
            </Badge>
            <div className="question-counter">
              Question {state.currentQuestionIndex + 1} of {selectedQuestions.length}
            </div>
            <Progress value={progress} className="medical-progress" />
          </div>
        </div>

        <div className="medical-question">
          <div className="question-card-medical">
            <h3 className="medical-question-text">{currentQuestion.question}</h3>

            <div className="answer-section">
              {currentQuestion.type === "scale" ? (
                <div className="scale-input">
                  <Label className="scale-label">Pain Level: {currentInput || "1"}</Label>
                  <Input
                    type="range"
                    min="1"
                    max="10"
                    value={currentInput || "1"}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    className="pain-slider"
                  />
                  <div className="scale-labels">
                    <span>No Pain</span>
                    <span>Severe Pain</span>
                  </div>
                </div>
              ) : currentQuestion.type === "boolean" ? (
                <RadioGroup value={currentInput} onValueChange={setCurrentInput} className="boolean-options">
                  <div className="boolean-option">
                    <RadioGroupItem value="yes" id="yes" />
                    <Label htmlFor="yes" className="boolean-label">
                      Yes
                    </Label>
                  </div>
                  <div className="boolean-option">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="boolean-label">
                      No
                    </Label>
                  </div>
                </RadioGroup>
              ) : (
                <Textarea
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  placeholder="Please provide your answer..."
                  className="medical-textarea"
                />
              )}
            </div>

            <Button
              onClick={handleMedicalResponse}
              disabled={!currentInput.trim() || state.isLoading}
              className="medical-submit-btn"
              size="lg"
            >
              {state.currentQuestionIndex === selectedQuestions.length - 1 ? "Submit All Responses" : "Next Question"}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const renderCompletedStep = () => (
    <div className="completed-container">
      <div className="success-animation">
        <div className="success-circle">
          <CheckCircle className="w-16 h-16 text-white" />
        </div>
      </div>

      <div className="completion-content">
        <h2 className="completion-title">Thank You for Your Time!</h2>
        <p className="completion-message">
          Your responses have been <span className="secure-text">securely stored</span> and will be reviewed by your
          doctor before your appointment.
        </p>

        <div className="completion-features">
          <div className="feature-item">
            <Shield className="w-5 h-5 text-green-500" />
            <span>Data Encrypted & Secure</span>
          </div>
          <div className="feature-item">
            <CheckCircle className="w-5 h-5 text-blue-500" />
            <span>Ready for Doctor Review</span>
          </div>
        </div>

        <div className="next-steps">
          <h4 className="next-steps-title">What happens next?</h4>
          <ul className="next-steps-list">
            <li>Your doctor will review your responses</li>
            <li>They'll be better prepared for your consultation</li>
            <li>You'll receive more personalized care</li>
          </ul>
        </div>
      </div>
    </div>
  )

  const renderLoadingStep = () => (
    <div className="loading-container">
      <div className="loading-animation">
        <div className="loading-spinner"></div>
      </div>
      <h3 className="loading-title">Saving Your Responses...</h3>
      <p className="loading-message">Please wait while we securely store your information.</p>
      <Progress value={66} className="loading-progress" />
    </div>
  )

  return (
    <div className="chatbot-wrapper">
      <Card className="chatbot-card">
        <CardContent className="chatbot-content">
          {state.isLoading && renderLoadingStep()}
          {!state.isLoading && state.currentStep === "consent" && renderConsentStep()}
          {!state.isLoading && state.currentStep === "declined" && renderDeclinedStep()}
          {!state.isLoading && state.currentStep === "personal" && renderPersonalStep()}
          {!state.isLoading && state.currentStep === "medical" && renderMedicalStep()}
          {!state.isLoading && state.currentStep === "completed" && renderCompletedStep()}
        </CardContent>
      </Card>
    </div>
  )
}

export default PreConsultChatbot
