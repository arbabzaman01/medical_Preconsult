"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

// Parallax Image Component
export const ParallaxImage: React.FC<{
  src: string
  alt: string
  className?: string
  speed?: number
}> = ({ src, alt, className, speed = 0.5 }) => {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => setOffset(window.pageYOffset)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className={cn("overflow-hidden", className)}>
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-300"
        style={{
          transform: `translateY(${offset * speed}px)`,
        }}
      />
    </div>
  )
}

// Floating Image with Glow
export const FloatingGlowImage: React.FC<{
  src: string
  alt: string
  className?: string
  glowColor?: string
}> = ({ src, alt, className, glowColor = "#3b82f6" }) => {
  return (
    <div className={cn("relative group", className)}>
      <div
        className="absolute -inset-4 rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-300 animate-pulse"
        style={{
          background: `radial-gradient(circle, ${glowColor}40 0%, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-500 animate-float"
      />
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  )
}

// Morphing Image Gallery
export const MorphingImageGallery: React.FC<{
  images: Array<{ src: string; alt: string; title?: string }>
  interval?: number
  className?: string
}> = ({ images, interval = 4000, className }) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length)
    }, interval)
    return () => clearInterval(timer)
  }, [images.length, interval])

  return (
    <div className={cn("relative overflow-hidden rounded-3xl", className)}>
      {images.map((image, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-all duration-1000 ease-in-out",
            index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-110",
          )}
        >
          <img src={image.src || "/placeholder.svg"} alt={image.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          {image.title && <div className="absolute bottom-4 left-4 text-white font-bold text-lg">{image.title}</div>}
        </div>
      ))}

      {/* Indicators */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        {images.map((_, index) => (
          <div
            key={index}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-300",
              index === currentIndex ? "bg-white scale-125" : "bg-white/50",
            )}
          />
        ))}
      </div>
    </div>
  )
}

// 3D Rotating Image
export const Rotating3DImage: React.FC<{
  src: string
  alt: string
  className?: string
}> = ({ src, alt, className }) => {
  return (
    <div className={cn("perspective-1000", className)}>
      <div className="relative preserve-3d animate-spin-slow group">
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className="w-full h-full object-cover rounded-2xl shadow-2xl transform group-hover:rotateY-12 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-2xl" />
      </div>
    </div>
  )
}

// Holographic Image Effect
export const HolographicImage: React.FC<{
  src: string
  alt: string
  className?: string
}> = ({ src, alt, className }) => {
  return (
    <div className={cn("relative group", className)}>
      <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-2xl opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt blur-sm"></div>
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="relative w-full h-full object-cover rounded-2xl shadow-2xl transform group-hover:scale-105 transition-all duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  )
}
