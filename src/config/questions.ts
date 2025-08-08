import type { MedicalQuestion, PatientContext } from "../types"

export const MEDICAL_QUESTIONS: MedicalQuestion[] = [
  {
    id: "pain_level",
    question: "On a scale of 1-10, how would you rate your current pain level?",
    type: "scale",
    category: "symptoms",
  },
  {
    id: "chest_pain",
    question: "Have you experienced any chest pain or shortness of breath recently?",
    type: "boolean",
    category: "symptoms",
  },
  {
    id: "medications",
    question: "Are you currently taking any medications? Please list them if applicable.",
    type: "text",
    category: "medical_history",
  },
  {
    id: "allergies",
    question: "Do you have any known allergies to medications, foods, or environmental factors?",
    type: "text",
    category: "medical_history",
  },
  {
    id: "sleep_hours",
    question: "How many hours of quality sleep do you typically get per night?",
    type: "text",
    category: "lifestyle",
  },
  {
    id: "surgeries",
    question: "Have you undergone any surgical procedures in the past 5 years?",
    type: "boolean",
    category: "medical_history",
  },
  {
    id: "tobacco_use",
    question: "Do you currently smoke or use any tobacco products?",
    type: "boolean",
    category: "lifestyle",
  },
  {
    id: "exercise_frequency",
    question: "How often do you engage in physical exercise or activities per week?",
    type: "text",
    category: "lifestyle",
  },
  {
    id: "weight_changes",
    question: "Have you experienced any unexplained weight loss or gain recently?",
    type: "boolean",
    category: "symptoms",
  },
  {
    id: "family_history",
    question: "Do you have a family history of heart disease, diabetes, cancer, or other chronic conditions?",
    type: "text",
    category: "medical_history",
  },
]

export const getRandomQuestions = (count = 5): MedicalQuestion[] => {
  const shuffled = [...MEDICAL_QUESTIONS].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

export const PERSONAL_QUESTIONS = [
  {
    field: "name" as keyof PatientContext,
    label: "What's your full name?",
    placeholder: "Enter your full name",
    type: "text",
    validation: (value: string) => value.trim().length >= 2,
    errorMessage: "Please enter your full name (at least 2 characters)",
  },
  {
    field: "dateOfBirth" as keyof PatientContext,
    label: "What's your date of birth?",
    placeholder: "DD/MM/YYYY",
    type: "text",
    validation: (value: string) => /^\d{2}\/\d{2}\/\d{4}$/.test(value),
    errorMessage: "Please enter date in DD/MM/YYYY format",
  },
  {
    field: "gender" as keyof PatientContext,
    label: "What's your gender?",
    placeholder: "",
    type: "radio",
    validation: (value: string) => value.trim().length > 0,
    errorMessage: "Please select your gender",
  },
]
