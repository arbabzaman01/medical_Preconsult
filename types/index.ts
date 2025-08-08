export type ChatStep = "start" | "name" | "dob" | "gender" | "medical" | "final"

export interface MedicalResponse {
  questionId: string
  question: string
  answer: string
  type: "text" | "scale" | "boolean"
}

export interface ChatData {
  name: string
  dateOfBirth: string
  gender: string
  medicalResponses: MedicalResponse[]
}
