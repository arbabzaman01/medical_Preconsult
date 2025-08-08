import type { ChatData } from "@/types"

export async function savePatientData(data: ChatData): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Saving patient data:", data)
      resolve(true)
    }, 2000)
  })
}
