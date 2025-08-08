"use client"

import React, { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

// Typewriter Effect
export const TypewriterText: React.FC<{
  text: string
  speed?: number
  className?: string
  onComplete?: () => void
}> = ({ text, speed = 50, className, onComplete }) => {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(text.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, speed)
      return () => clearTimeout(timer)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, speed, onComplete])

  return (
    <span className={cn("font-mono", className)}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Gradient Text with Animation
export const AnimatedGradientText: React.FC<{
  children: React.ReactNode
  className?: string
  colors?: string[]
}> = ({ children, className, colors = ["#3b82f6", "#8b5cf6", "#ec4899"] }) => {
  return (
    <span
      className={cn("font-bold bg-clip-text text-transparent animate-gradient-x", className)}
      style={{
        backgroundImage: `linear-gradient(-45deg, ${colors.join(", ")})`,
        backgroundSize: "400% 400%",
      }}
    >
      {children}
    </span>
  )
}

// Glowing Text Effect
export const GlowText: React.FC<{
  children: React.ReactNode
  className?: string
  glowColor?: string
}> = ({ children, className, glowColor = "#3b82f6" }) => {
  return (
    <span
      className={cn("font-bold animate-pulse", className)}
      style={{
        textShadow: `
          0 0 5px ${glowColor}40,
          0 0 10px ${glowColor}40,
          0 0 15px ${glowColor}40,
          0 0 20px ${glowColor}40
        `,
      }}
    >
      {children}
    </span>
  )
}

// Bouncing Text Animation
export const BouncingText: React.FC<{
  text: string
  className?: string
  delay?: number
}> = ({ text, className, delay = 100 }) => {
  return (
    <div className={cn("flex", className)}>
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="animate-bounce inline-block"
          style={{
            animationDelay: `${index * delay}ms`,
            animationDuration: "1s",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  )
}

// Slide In Text
export const SlideInText: React.FC<{
  children: React.ReactNode
  direction?: "left" | "right" | "up" | "down"
  className?: string
  delay?: number
}> = ({ children, direction = "left", className, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const getTransform = () => {
    if (!isVisible) {
      switch (direction) {
        case "left":
          return "translateX(-100px)"
        case "right":
          return "translateX(100px)"
        case "up":
          return "translateY(-50px)"
        case "down":
          return "translateY(50px)"
        default:
          return "translateX(-100px)"
      }
    }
    return "translate(0)"
  }

  return (
    <div
      className={cn("transition-all duration-700 ease-out", className)}
      style={{
        transform: getTransform(),
        opacity: isVisible ? 1 : 0,
      }}
    >
      {children}
    </div>
  )
}

// Morphing Text Effect
export const MorphingText: React.FC<{
  texts: string[]
  interval?: number
  className?: string
}> = ({ texts, interval = 3000, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % texts.length)
    }, interval)
    return () => clearInterval(timer)
  }, [texts.length, interval])

  return <span className={cn("transition-all duration-500 ease-in-out", className)}>{texts[currentIndex]}</span>
}

// Neon Text Effect
export const NeonText: React.FC<{
  children: React.ReactNode
  className?: string
  color?: string
}> = ({ children, className, color = "#00ff88" }) => {
  return (
    <span
      className={cn("font-bold animate-pulse", className)}
      style={{
        color: color,
        textShadow: `
          0 0 5px ${color},
          0 0 10px ${color},
          0 0 15px ${color},
          0 0 20px ${color},
          0 0 35px ${color},
          0 0 40px ${color}
        `,
      }}
    >
      {children}
    </span>
  )
}

// Floating Text
export const FloatingText: React.FC<{
  children: React.ReactNode
  className?: string
  amplitude?: number
  speed?: number
}> = ({ children, className, amplitude = 10, speed = 2 }) => {
  return (
    <div
      className={cn("animate-float", className)}
      style={
        {
          animation: `float ${speed}s ease-in-out infinite`,
          "--float-amplitude": `${amplitude}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}

// Reveal Text on Scroll
export const RevealText: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-1000 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className,
      )}
    >
      {children}
    </div>
  )
}
