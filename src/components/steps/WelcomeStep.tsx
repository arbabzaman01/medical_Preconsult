"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedCard } from "../ui/AnimatedCard"
import { GradientText, AnimatedText, TypewriterText } from "../ui/Typography"
import { Heart, Shield, Clock, Sparkles, ArrowRight, Star } from "lucide-react"

interface WelcomeStepProps {
  onStart: () => void
}

export const WelcomeStep: React.FC<WelcomeStepProps> = ({ onStart }) => {
  return (
    <div className="welcome-container">
      {/* Hero Section */}
      <div className="hero-section">
        <AnimatedCard delay={200} className="hero-card" glowColor="blue">
          <div className="hero-content">
            {/* Brand Header */}
            <AnimatedText delay={400}>
              <div className="brand-section">
                <div className="brand-icon-wrapper">
                  <div className="brand-icon">
                    <Sparkles className="w-12 h-12 text-white animate-pulse" />
                  </div>
                  <div className="icon-glow"></div>
                </div>
                <div className="brand-text">
                  <h1 className="brand-title">
                    <GradientText gradient="from-blue-600 via-purple-600 to-pink-600">PreConsult</GradientText>
                  </h1>
                  <p className="brand-subtitle">
                    <TypewriterText speed={80}>Your Smart Health Assessment Partner</TypewriterText>
                  </p>
                </div>
              </div>
            </AnimatedText>

            {/* Hero Image */}
            <AnimatedText delay={600}>
              <div className="hero-image-container">
                <img
                  src="/placeholder.svg?height=300&width=500&text=Modern+Healthcare+Technology"
                  alt="Modern Healthcare"
                  className="hero-image"
                />
                <div className="image-overlay">
                  <div className="floating-elements">
                    <div className="floating-element element-1">
                      <Heart className="w-6 h-6 text-red-500" />
                    </div>
                    <div className="floating-element element-2">
                      <Shield className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="floating-element element-3">
                      <Star className="w-6 h-6 text-yellow-500" />
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedText>

            {/* Welcome Message */}
            <AnimatedText delay={800}>
              <div className="welcome-message">
                <h2 className="welcome-title">
                  Welcome to the Future of{" "}
                  <GradientText gradient="from-emerald-600 to-blue-600">Healthcare</GradientText>
                </h2>
                <p className="welcome-description">
                  Experience our intelligent pre-consultation system designed to streamline your healthcare journey. Our
                  advanced assessment helps doctors provide you with more personalized and effective care.
                </p>
              </div>
            </AnimatedText>

            {/* Features Grid */}
            <AnimatedText delay={1000}>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon secure">
                    <Shield className="w-8 h-8" />
                  </div>
                  <div className="feature-content">
                    <h3 className="feature-title">100% Secure</h3>
                    <p className="feature-description">End-to-end encryption</p>
                  </div>
                </div>

                <div className="feature-card">
                  <div className="feature-icon fast">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div className="feature-content">
                    <h3 className="feature-title">Quick & Easy</h3>
                    <p className="feature-description">Just 3-5 minutes</p>
                  </div>
                </div>

                <div className="feature-card">
                  <div className="feature-icon smart">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <div className="feature-content">
                    <h3 className="feature-title">AI-Powered</h3>
                    <p className="feature-description">Intelligent assessment</p>
                  </div>
                </div>
              </div>
            </AnimatedText>

            {/* CTA Section */}
            <AnimatedText delay={1200}>
              <div className="cta-section">
                <div className="cta-badges">
                  <Badge variant="secondary" className="trust-badge">
                    <Heart className="w-4 h-4 mr-2 text-red-500" />
                    Trusted by 10,000+ patients
                  </Badge>
                  <Badge variant="outline" className="rating-badge">
                    <Star className="w-4 h-4 mr-2 text-yellow-500" />
                    4.9/5 Rating
                  </Badge>
                </div>

                <Button onClick={onStart} size="lg" className="start-button">
                  <span className="button-text">Begin Your Health Assessment</span>
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  <div className="button-glow"></div>
                </Button>

                <p className="privacy-note">
                  <Shield className="w-4 h-4 mr-2 text-green-500" />
                  Your privacy is protected. All data is encrypted and secure.
                </p>
              </div>
            </AnimatedText>
          </div>
        </AnimatedCard>
      </div>
    </div>
  )
}
