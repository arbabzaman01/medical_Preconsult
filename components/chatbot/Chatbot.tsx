"use client"

import { useChatFlow } from "@/hooks/useChatFlow"
import { PreConsultStart } from "./PreConsultStart"
import { NameStep } from "./NameStep"
import { DOBStep } from "./DOBStep"
import { GenderStep } from "./GenderStep"
import { MedicalQuestions } from "./MedicalQuestions"
import { FinalMessage } from "./FinalMessage"

export function Chatbot() {
  const { currentStep, data, nextStep, prevStep, updateData } = useChatFlow()

  const renderStep = () => {
    switch (currentStep) {
      case "start":
        return <PreConsultStart onAgree={nextStep} onDecline={() => {}} />
      case "name":
        return (
          <NameStep value={data.name} onChange={(name) => updateData({ name })} onNext={nextStep} onBack={prevStep} />
        )
      case "dob":
        return (
          <DOBStep
            value={data.dateOfBirth}
            onChange={(dateOfBirth) => updateData({ dateOfBirth })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case "gender":
        return (
          <GenderStep
            value={data.gender}
            onChange={(gender) => updateData({ gender })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case "medical":
        return (
          <MedicalQuestions
            responses={data.medicalResponses}
            onUpdate={(responses) => updateData({ medicalResponses: responses })}
            onNext={nextStep}
            onBack={prevStep}
          />
        )
      case "final":
        return <FinalMessage data={data} onRestart={() => window.location.reload()} />
      default:
        return <PreConsultStart onAgree={nextStep} onDecline={() => {}} />
    }
  }

  return <div className="w-full">{renderStep()}</div>
}
