export interface PatientContext {
  name: string
  dateOfBirth: string
  gender: string
}

export interface QuestionResponse {
  question: string
  answer: string
  questionId: number
}

export interface ChatbotState {
  currentStep: "consent" | "personal" | "medical" | "completed" | "declined"
  currentQuestionIndex: number
  patientContext: PatientContext
  responses: QuestionResponse[]
  isLoading: boolean
}

export interface MedicalQuestion {
  id: number
  question: string
  type: "text" | "scale" | "boolean"
}
