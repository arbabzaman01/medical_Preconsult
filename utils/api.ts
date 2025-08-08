import type { PatientContext, QuestionResponse } from "../types/chatbot"

export interface SaveResponsesPayload {
  patientContext: PatientContext
  userResponses: QuestionResponse[]
}

export const savePatientResponses = async (payload: SaveResponsesPayload): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Saving patient responses:", payload)
      resolve(true)
    }, 2000)
  })
}
