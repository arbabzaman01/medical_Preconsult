export interface PatientContext {
  name: string
  dateOfBirth: string
  gender: string
}

export interface QuestionResponse {
  question: string
  answer: string
  questionId: string
  timestamp: Date
}

export interface MedicalQuestion {
  id: string
  question: string
  type: "text" | "scale" | "boolean"
  category: "general" | "symptoms" | "lifestyle" | "medical_history"
}

export interface ChatbotState {
  currentStep: "consent" | "personal" | "medical" | "loading" | "completed" | "declined"
  currentQuestionIndex: number
  patientContext: PatientContext
  responses: QuestionResponse[]
  selectedQuestions: MedicalQuestion[]
  isLoading: boolean
  canGoBack: boolean
  progress: number
}

export interface SavedAnswers {
  personal: PatientContext
  medical: string[]
  responses: QuestionResponse[]
}
