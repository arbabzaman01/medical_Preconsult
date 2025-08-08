import type { PatientContext, QuestionResponse } from "../types/chatbot"

export interface MedicalQuestion {
  id: string
  question: string
  type: "text" | "scale" | "boolean"
}

export interface SaveResponsesPayload {
  patientContext: PatientContext
  userResponses: QuestionResponse[]
}

const MEDICAL_QUESTIONS: MedicalQuestion[] = [
  {
    id: "1",
    question: "On a scale of 1-10, how would you rate your current pain level?",
    type: "scale",
  },
  {
    id: "2",
    question: "Have you experienced any chest pain or shortness of breath recently?",
    type: "boolean",
  },
  {
    id: "3",
    question: "Are you currently taking any medications? If yes, please list them.",
    type: "text",
  },
  {
    id: "4",
    question: "Do you have any known allergies to medications or foods?",
    type: "text",
  },
  {
    id: "5",
    question: "How many hours of sleep do you typically get per night?",
    type: "text",
  },
  {
    id: "6",
    question: "Have you had any surgeries in the past 5 years?",
    type: "boolean",
  },
  {
    id: "7",
    question: "Do you smoke or use tobacco products?",
    type: "boolean",
  },
  {
    id: "8",
    question: "How often do you exercise per week?",
    type: "text",
  },
  {
    id: "9",
    question: "Have you experienced any unexplained weight loss or gain recently?",
    type: "boolean",
  },
  {
    id: "10",
    question: "Do you have a family history of heart disease, diabetes, or cancer?",
    type: "text",
  },
]

export const getRandomQuestions = (count = 5): MedicalQuestion[] => {
  const shuffled = [...MEDICAL_QUESTIONS].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export const savePatientResponses = async (payload: SaveResponsesPayload): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Saving patient responses:", payload)
      resolve(true)
    }, 2000)
  })
}
