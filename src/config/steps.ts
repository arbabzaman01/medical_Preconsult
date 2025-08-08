import type { StepConfig } from "../types"

export const STEP_CONFIGS: Record<string, StepConfig> = {
  welcome: {
    title: "Welcome to PreConsult",
    subtitle: "Your Smart Health Assessment Partner",
    icon: "🏥",
    color: "#3b82f6",
    gradient: "from-blue-500 to-purple-600",
  },
  consent: {
    title: "Privacy & Consent",
    subtitle: "Your data security is our priority",
    icon: "🔒",
    color: "#10b981",
    gradient: "from-emerald-500 to-teal-600",
  },
  personal: {
    title: "Personal Information",
    subtitle: "Help us know you better",
    icon: "👤",
    color: "#8b5cf6",
    gradient: "from-purple-500 to-pink-600",
  },
  medical: {
    title: "Health Assessment",
    subtitle: "Quick medical questionnaire",
    icon: "🩺",
    color: "#f59e0b",
    gradient: "from-amber-500 to-orange-600",
  },
  completed: {
    title: "Assessment Complete",
    subtitle: "Thank you for your time",
    icon: "✅",
    color: "#10b981",
    gradient: "from-green-500 to-emerald-600",
  },
}
