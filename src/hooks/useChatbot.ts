"use client"

import { useState, useCallback, useEffect, useRef } from "react"
import type { ChatbotState, PatientContext, QuestionResponse, SavedAnswers } from "../types"
import { getRandomQuestions } from "../config/questions"
import { apiService } from "../services/api"

const STORAGE_KEY = "preconsult_chatbot_state"

export const useChatbot = () => {
  const [state, setState] = useState<ChatbotState>({
    currentStep: "consent",
    currentQuestionIndex: 0,
    patientContext: { name: "", dateOfBirth: "", gender: "" },
    responses: [],
    selectedQuestions: [],
    isLoading: false,
    canGoBack: false,
    progress: 0,
  })

  const [currentInput, setCurrentInput] = useState<string>("")
  const [savedAnswers, setSavedAnswers] = useState<SavedAnswers>({
    personal: { name: "", dateOfBirth: "", gender: "" },
    medical: [],
    responses: [],
  })

  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`)
  const startTimeRef = useRef<number>(Date.now())

  // Load saved state from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsedState = JSON.parse(saved)
        setState((prev) => ({ ...prev, ...parsedState }))
        setSavedAnswers(parsedState.savedAnswers || savedAnswers)
      }
    } catch (error) {
      console.warn("Failed to load saved state:", error)
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    try {
      const stateToSave = {
        ...state,
        savedAnswers,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave))
    } catch (error) {
      console.warn("Failed to save state:", error)
    }
  }, [state, savedAnswers])

  // Initialize medical questions when entering medical step
  useEffect(() => {
    if (state.currentStep === "medical" && state.selectedQuestions.length === 0) {
      const questions = getRandomQuestions(5)
      setState((prev) => ({ ...prev, selectedQuestions: questions }))
      // Initialize medical answers array if not already done
      if (savedAnswers.medical.length === 0) {
        setSavedAnswers((prev) => ({
          ...prev,
          medical: new Array(5).fill(""),
        }))
      }
    }
  }, [state.currentStep, state.selectedQuestions.length, savedAnswers.medical.length])

  // Restore current input when navigating in medical questions
  useEffect(() => {
    if (state.currentStep === "medical" && savedAnswers.medical.length > 0) {
      const savedAnswer = savedAnswers.medical[state.currentQuestionIndex] || ""
      setCurrentInput(savedAnswer)
    }
  }, [state.currentStep, state.currentQuestionIndex, savedAnswers.medical])

  // Calculate progress
  useEffect(() => {
    let progress = 0
    switch (state.currentStep) {
      case "consent":
        progress = 5
        break
      case "personal":
        progress = 15 + (state.currentQuestionIndex / 3) * 25 // 15-40%
        break
      case "medical":
        progress = 40 + (state.currentQuestionIndex / 5) * 45 // 40-85%
        break
      case "loading":
        progress = 90
        break
      case "completed":
        progress = 100
        break
      default:
        progress = 0
    }
    setState((prev) => ({ ...prev, progress }))
  }, [state.currentStep, state.currentQuestionIndex])

  // Update back navigation availability
  useEffect(() => {
    const canGoBack =
      (state.currentStep === "personal" && state.currentQuestionIndex >= 0) ||
      (state.currentStep === "medical" && state.currentQuestionIndex >= 0)
    setState((prev) => ({ ...prev, canGoBack }))
  }, [state.currentStep, state.currentQuestionIndex])

  // Handle consent
  const handleConsent = useCallback((agreed: boolean) => {
    if (agreed) {
      setState((prev) => ({ ...prev, currentStep: "personal", canGoBack: true }))
    } else {
      setState((prev) => ({ ...prev, currentStep: "declined" }))
    }
  }, [])

  // Update personal information
  const updatePersonalInfo = useCallback((field: keyof PatientContext, value: string) => {
    setState((prev) => ({
      ...prev,
      patientContext: { ...prev.patientContext, [field]: value },
    }))
    setSavedAnswers((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }))
  }, [])

  // Navigate through personal questions
  const nextPersonalQuestion = useCallback(() => {
    if (state.currentQuestionIndex < 2) {
      setState((prev) => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex + 1 }))
    } else {
      setState((prev) => ({
        ...prev,
        currentStep: "medical",
        currentQuestionIndex: 0,
      }))
    }
  }, [state.currentQuestionIndex])

  // Go back in personal questions
  const backPersonalQuestion = useCallback(() => {
    if (state.currentQuestionIndex > 0) {
      setState((prev) => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 }))
    } else {
      setState((prev) => ({
        ...prev,
        currentStep: "consent",
        currentQuestionIndex: 0,
        canGoBack: false,
      }))
    }
  }, [state.currentQuestionIndex])

  // Update medical input with immediate saving
  const updateMedicalInput = useCallback(
    (value: string) => {
      setCurrentInput(value)
      // Save immediately to our answers array
      setSavedAnswers((prev) => {
        const newMedical = [...prev.medical]
        newMedical[state.currentQuestionIndex] = value
        return { ...prev, medical: newMedical }
      })
    },
    [state.currentQuestionIndex],
  )

  // Submit medical response
  const submitMedicalResponse = useCallback(() => {
    if (!currentInput.trim()) return

    const currentQuestion = state.selectedQuestions[state.currentQuestionIndex]
    const newResponse: QuestionResponse = {
      question: currentQuestion.question,
      answer: currentInput,
      questionId: currentQuestion.id,
      timestamp: new Date(),
    }

    // Update responses
    setSavedAnswers((prev) => {
      const newResponses = [...prev.responses]
      const existingIndex = newResponses.findIndex((r) => r.questionId === currentQuestion.id)
      if (existingIndex >= 0) {
        newResponses[existingIndex] = newResponse
      } else {
        newResponses.push(newResponse)
      }
      return { ...prev, responses: newResponses }
    })

    // Move to next question or submit
    if (state.currentQuestionIndex < state.selectedQuestions.length - 1) {
      setState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }))
    } else {
      handleSubmitAllResponses()
    }
  }, [currentInput, state.selectedQuestions, state.currentQuestionIndex])

  // Go back in medical questions
  const backMedicalQuestion = useCallback(() => {
    if (state.currentQuestionIndex > 0) {
      setState((prev) => ({ ...prev, currentQuestionIndex: prev.currentQuestionIndex - 1 }))
    } else {
      setState((prev) => ({
        ...prev,
        currentStep: "personal",
        currentQuestionIndex: 2,
      }))
      setCurrentInput("")
    }
  }, [state.currentQuestionIndex])

  // Submit all responses
  const handleSubmitAllResponses = useCallback(async () => {
    setState((prev) => ({ ...prev, currentStep: "loading", isLoading: true }))

    try {
      const completionTime = Date.now() - startTimeRef.current
      const finalResponses = state.selectedQuestions.map((question, index) => ({
        question: question.question,
        answer: savedAnswers.medical[index] || "",
        questionId: question.id,
        timestamp: new Date(),
      }))

      const result = await apiService.savePatientResponses({
        patientContext: state.patientContext,
        userResponses: finalResponses,
        sessionId,
        timestamp: new Date(),
        metadata: {
          userAgent: navigator.userAgent,
          completionTime,
          totalQuestions: state.selectedQuestions.length + 3,
        },
      })

      if (result.success) {
        setState((prev) => ({
          ...prev,
          currentStep: "completed",
          isLoading: false,
          responses: finalResponses,
        }))
        // Clear saved state after successful completion
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch (error) {
      console.error("❌ Error saving responses:", error)
      setState((prev) => ({ ...prev, isLoading: false, currentStep: "medical" }))
    }
  }, [state.patientContext, state.selectedQuestions, savedAnswers.medical, sessionId])

  // Restart the process
  const restartProcess = useCallback(() => {
    setState({
      currentStep: "consent",
      currentQuestionIndex: 0,
      patientContext: { name: "", dateOfBirth: "", gender: "" },
      responses: [],
      selectedQuestions: [],
      isLoading: false,
      canGoBack: false,
      progress: 0,
    })
    setSavedAnswers({
      personal: { name: "", dateOfBirth: "", gender: "" },
      medical: [],
      responses: [],
    })
    setCurrentInput("")
    startTimeRef.current = Date.now()
    localStorage.removeItem(STORAGE_KEY)
  }, [])

  return {
    state,
    currentInput,
    savedAnswers,
    sessionId,
    // Actions
    handleConsent,
    updatePersonalInfo,
    nextPersonalQuestion,
    backPersonalQuestion,
    updateMedicalInput,
    submitMedicalResponse,
    backMedicalQuestion,
    restartProcess,
  }
}
