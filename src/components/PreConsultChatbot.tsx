"use client"

import type React from "react"
import { useChatbot } from "../hooks/useChatbot"
import { ConsentStep } from "./steps/ConsentStep"
import { DeclinedStep } from "./steps/DeclinedStep"
import { PersonalStep } from "./steps/PersonalStep"
import { MedicalStep } from "./steps/MedicalStep"
import { LoadingStep } from "./steps/LoadingStep"
import { CompletedStep } from "./steps/CompletedStep"

const PreConsultChatbot: React.FC = () => {
  const {
    state,
    currentInput,
    handleConsent,
    updatePersonalInfo,
    nextPersonalQuestion,
    backPersonalQuestion,
    updateMedicalInput,
    submitMedicalResponse,
    backMedicalQuestion,
    restartProcess,
  } = useChatbot()

  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case "consent":
        return <ConsentStep onConsent={handleConsent} />

      case "declined":
        return <DeclinedStep onRestart={restartProcess} />

      case "personal":
        return (
          <PersonalStep
            patientContext={state.patientContext}
            currentQuestionIndex={state.currentQuestionIndex}
            onUpdateInfo={updatePersonalInfo}
            onNext={nextPersonalQuestion}
            onBack={backPersonalQuestion}
            canGoBack={state.canGoBack}
          />
        )

      case "medical":
        return (
          <MedicalStep
            selectedQuestions={state.selectedQuestions}
            currentQuestionIndex={state.currentQuestionIndex}
            currentInput={currentInput}
            onInputChange={updateMedicalInput}
            onNext={submitMedicalResponse}
            onBack={backMedicalQuestion}
            isLoading={state.isLoading}
          />
        )

      case "loading":
        return <LoadingStep progress={state.progress} />

      case "completed":
        return <CompletedStep onRestart={restartProcess} />

      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 flex items-center justify-center p-4">
            <div className="text-center bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-red-600 mb-4">Unknown Step: {state.currentStep}</h2>
              <p className="text-gray-600 mb-4">Something went wrong. Please restart the process.</p>
              <button
                onClick={restartProcess}
                className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Restart Assessment
              </button>
            </div>
          </div>
        )
    }
  }

  return <div className="min-h-screen">{renderCurrentStep()}</div>
}

export default PreConsultChatbot
