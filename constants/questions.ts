export const MEDICAL_QUESTIONS = [
  {
    id: "pain_level",
    question: "On a scale of 1-10, how would you rate your current pain level?",
    type: "scale" as const,
  },
  {
    id: "chest_pain",
    question: "Have you experienced any chest pain or shortness of breath recently?",
    type: "boolean" as const,
  },
  {
    id: "medications",
    question: "Are you currently taking any medications? If yes, please list them.",
    type: "text" as const,
  },
  {
    id: "allergies",
    question: "Do you have any known allergies to medications or foods?",
    type: "text" as const,
  },
  {
    id: "sleep_hours",
    question: "How many hours of sleep do you typically get per night?",
    type: "text" as const,
  },
  {
    id: "surgeries",
    question: "Have you had any surgeries in the past 5 years?",
    type: "boolean" as const,
  },
  {
    id: "tobacco_use",
    question: "Do you smoke or use tobacco products?",
    type: "boolean" as const,
  },
  {
    id: "exercise_frequency",
    question: "How often do you exercise per week?",
    type: "text" as const,
  },
  {
    id: "weight_changes",
    question: "Have you experienced any unexplained weight loss or gain recently?",
    type: "boolean" as const,
  },
  {
    id: "family_history",
    question: "Do you have a family history of heart disease, diabetes, or cancer?",
    type: "text" as const,
  },
] as const
