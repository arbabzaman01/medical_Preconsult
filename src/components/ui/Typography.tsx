"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface TypographyProps {
  children: React.ReactNode
  className?: string
}

export const GradientText: React.FC<TypographyProps & { gradient?: string }> = ({
  children,
  className,
  gradient = "from-blue-600 to-purple-600",
}) => (
  <span className={cn(`bg-gradient-to-r ${gradient} bg-clip-text text-transparent font-bold`, className)}>
    {children}
  </span>
)

export const AnimatedText: React.FC<TypographyProps & { delay?: number }> = ({ children, className, delay = 0 }) => (
  <div
    className={cn("animate-fade-in-up", className)}
    style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
  >
    {children}
  </div>
)

export const GlowText: React.FC<TypographyProps & { color?: string }> = ({ children, className, color = "blue" }) => (
  <span
    className={cn("font-bold", className)}
    style={{
      textShadow: `0 0 20px var(--${color}-500), 0 0 40px var(--${color}-400), 0 0 60px var(--${color}-300)`,
    }}
  >
    {children}
  </span>
)

export const TypewriterText: React.FC<TypographyProps & { speed?: number }> = ({ children, className, speed = 50 }) => {
  const [displayText, setDisplayText] = React.useState("")
  const text = children?.toString() || ""

  React.useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, speed)

    return () => clearInterval(timer)
  }, [text, speed])

  return <span className={cn("font-mono", className)}>{displayText}</span>
}

export const FloatingText: React.FC<TypographyProps> = ({ children, className }) => (
  <div className={cn("animate-float", className)}>{children}</div>
)
