"use client"
import { Card } from "@/components/ui/card"
import { Chatbot } from "@/components/chatbot/Chatbot"
import styles from "./Consult.module.css"

export default function Consult() {
  return (
    <div className={styles.consultWrapper}>
      <div className={styles.consultContainer}>
        <Card className={styles.consultCard}>
          <Chatbot />
        </Card>
      </div>
    </div>
  )
}
