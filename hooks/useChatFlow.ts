"use client"

import { useState } from "react"
import type { ChatData, ChatStep } from "@/types"
import { savePatientData } from "@/lib/api"

const initialData: ChatData = {
  name: "",
  dateOfBirth: "",
  gender: "",
  medicalResponses: [],
}

export function useChatFlow() {
  const [currentStep, setCurrentStep] = useState<ChatStep>("start")
  const [data, setData] = useState<ChatData>(initialData)

  const updateData = (updates: Partial<ChatData>) => {
    setData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = async () => {
    switch (currentStep) {
      case "start":
        setCurrentStep("name")
        break
      case "name":
        setCurrentStep("dob")
        break
      case "dob":
        setCurrentStep("gender")
        break
      case "gender":
        setCurrentStep("medical")
        break
      case "medical":
        // Save data before final step
        try {
          await savePatientData(data)
          setCurrentStep("final")
        } catch (error) {
          console.error("Failed to save data:", error)
        }
        break
      default:
        break
    }
  }

  const prevStep = () => {
    switch (currentStep) {
      case "name":
        setCurrentStep("start")
        break
      case "dob":
        setCurrentStep("name")
        break
      case "gender":
        setCurrentStep("dob")
        break
      case "medical":
        setCurrentStep("gender")
        break
      default:
        break
    }
  }

  return {
    currentStep,
    data,
    updateData,
    nextStep,
    prevStep,
  }
}
