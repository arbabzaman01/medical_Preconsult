import type { PatientContext, QuestionResponse } from "../types"

export interface SaveResponsesPayload {
  patientContext: PatientContext
  userResponses: QuestionResponse[]
  sessionId: string
  timestamp: Date
  metadata: {
    userAgent: string
    completionTime: number
    totalQuestions: number
  }
}

export interface ApiResponse {
  success: boolean
  sessionId: string
  message: string
  data?: any
}

export class PreConsultAPI {
  private static instance: PreConsultAPI

  static getInstance(): PreConsultAPI {
    if (!PreConsultAPI.instance) {
      PreConsultAPI.instance = new PreConsultAPI()
    }
    return PreConsultAPI.instance
  }

  async savePatientResponses(payload: SaveResponsesPayload): Promise<ApiResponse> {
    // Simulate realistic API call with progress updates
    return new Promise((resolve) => {
      console.log("🚀 Starting API call...")
      console.log("📊 Payload:", payload)

      setTimeout(() => {
        console.log("💾 Saving to database...")
      }, 800)

      setTimeout(() => {
        console.log("🔐 Encrypting sensitive data...")
      }, 1600)

      setTimeout(() => {
        console.log("📧 Notifying healthcare provider...")
      }, 2400)

      setTimeout(() => {
        console.log("✅ Save completed successfully!")
        resolve({
          success: true,
          sessionId: payload.sessionId,
          message: "Patient responses saved successfully",
          data: {
            patientId: `patient_${Date.now()}`,
            appointmentReady: true,
          },
        })
      }, 3000)
    })
  }

  async validateSession(sessionId: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(true), 300)
    })
  }
}

export const apiService = PreConsultAPI.getInstance()
