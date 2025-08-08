import type React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  gradient?: string
  glowColor?: string
  delay?: number
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  className,
  gradient = "from-white to-gray-50",
  glowColor = "blue",
  delay = 0,
}) => {
  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl",
        "animate-slide-in-up border-0 shadow-xl",
        className,
      )}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "both",
        background: `linear-gradient(135deg, var(--${glowColor}-50), var(--${glowColor}-100))`,
        boxShadow: `0 20px 40px rgba(var(--${glowColor}-500-rgb), 0.1)`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-5" />
      <div className="absolute -top-1 -left-1 w-2 h-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full animate-pulse" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-gradient-to-br from-pink-400 to-red-500 rounded-full animate-pulse" />
      <CardContent className="relative z-10 p-6">{children}</CardContent>
    </Card>
  )
}
