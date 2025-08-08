"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CheckCircle, XCircle, Shield, Eye, FileText, Heart, Sparkles, Star, Award } from "lucide-react"
import { TypewriterText, AnimatedGradientText, GlowText, SlideInText, FloatingText, NeonText } from "../ui/CreativeText"
import { FloatingGlowImage, MorphingImageGallery, HolographicImage } from "../ui/ImageComponents"

interface ConsentStepProps {
  onConsent: (agreed: boolean) => void
}

export const ConsentStep: React.FC<ConsentStepProps> = ({ onConsent }) => {
  const heroImages = [
    {
      src: "/placeholder.svg?height=400&width=600&text=Modern+Doctor+with+Tablet+Technology",
      alt: "Modern Healthcare Technology",
      title: "Advanced Healthcare",
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=AI+Medical+Consultation+Interface",
      alt: "AI Medical Interface",
      title: "Smart Diagnosis",
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=Futuristic+Medical+Equipment+Lab",
      alt: "Medical Laboratory",
      title: "Cutting-edge Technology",
    },
    {
      src: "/placeholder.svg?height=400&width=600&text=Digital+Health+Dashboard+Analytics",
      alt: "Health Analytics",
      title: "Data-Driven Care",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-blue-200 rounded-full opacity-20 animate-float"></div>
        <div
          className="absolute -top-32 -right-32 w-64 h-64 bg-purple-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute -bottom-20 left-1/2 w-32 h-32 bg-pink-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 -right-20 w-24 h-24 bg-indigo-200 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
      </div>

      <Card className="w-full max-w-6xl shadow-2xl border-0 bg-white/95 backdrop-blur-sm overflow-hidden relative z-10">
        <CardHeader className="text-center pb-6 relative">
          {/* Premium Brand Section */}
          <SlideInText direction="down" delay={200}>
            <div className="flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-2xl animate-bounce-in">
                  <Sparkles className="w-12 h-12 text-white animate-pulse" />
                </div>
                <div className="absolute -top-3 -right-3">
                  <Badge
                    variant="secondary"
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 animate-pulse"
                  >
                    <Award className="w-3 h-3 mr-1" />
                    <TypewriterText text="Premium" speed={100} />
                  </Badge>
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full opacity-30 animate-pulse blur-lg"></div>
              </div>
            </div>
          </SlideInText>

          <SlideInText direction="up" delay={600}>
            <CardTitle className="text-6xl font-black mb-4">
              <AnimatedGradientText
                colors={["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981"]}
                className="text-6xl"
              >
                PreConsult
              </AnimatedGradientText>
            </CardTitle>
          </SlideInText>

          <SlideInText direction="left" delay={1000}>
            <CardDescription className="text-2xl font-semibold mb-2">
              <NeonText color="#6366f1">Your Smart Health Assessment Partner</NeonText>
            </CardDescription>
            <div className="flex items-center justify-center space-x-4 text-sm">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <Star className="w-3 h-3 mr-1 text-yellow-500" />
                <TypewriterText text="4.9/5 Rating" speed={50} />
              </Badge>
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                <Heart className="w-3 h-3 mr-1 text-red-500" />
                <TypewriterText text="10,000+ Patients" speed={50} />
              </Badge>
            </div>
          </SlideInText>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Hero Image Gallery */}
          <SlideInText direction="up" delay={1200}>
            <div className="relative">
              <MorphingImageGallery images={heroImages} interval={3500} className="h-80 shadow-2xl" />
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-3xl opacity-20 animate-pulse blur-xl"></div>
            </div>
          </SlideInText>

          {/* Enhanced Privacy Features */}
          <SlideInText direction="up" delay={1400}>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-2xl transition-all duration-500 hover-lift group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start space-x-4">
                    <FloatingGlowImage
                      src="/placeholder.svg?height=60&width=60&text=🔒"
                      alt="Security"
                      className="w-12 h-12 flex-shrink-0"
                      glowColor="#3b82f6"
                    />
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2">
                        <GlowText glowColor="#3b82f6">End-to-End Encryption</GlowText>
                      </h3>
                      <p className="text-gray-600 text-sm">
                        <TypewriterText text="Military-grade 256-bit encryption protects your data" speed={30} />
                      </p>
                      <Badge variant="outline" className="mt-2 bg-blue-50 text-blue-700 border-blue-200">
                        <Shield className="w-3 h-3 mr-1" />
                        Bank-level Security
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-2xl transition-all duration-500 hover-lift group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start space-x-4">
                    <FloatingGlowImage
                      src="/placeholder.svg?height=60&width=60&text=👁️"
                      alt="Privacy"
                      className="w-12 h-12 flex-shrink-0"
                      glowColor="#8b5cf6"
                    />
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2">
                        <GlowText glowColor="#8b5cf6">Zero Data Sharing</GlowText>
                      </h3>
                      <p className="text-gray-600 text-sm">
                        <TypewriterText text="Your information never leaves our secure servers" speed={30} />
                      </p>
                      <Badge variant="outline" className="mt-2 bg-purple-50 text-purple-700 border-purple-200">
                        <Eye className="w-3 h-3 mr-1" />
                        100% Private
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 hover:shadow-2xl transition-all duration-500 hover-lift group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start space-x-4">
                    <FloatingGlowImage
                      src="/placeholder.svg?height=60&width=60&text=📋"
                      alt="Compliance"
                      className="w-12 h-12 flex-shrink-0"
                      glowColor="#10b981"
                    />
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg mb-2">
                        <GlowText glowColor="#10b981">HIPAA Certified</GlowText>
                      </h3>
                      <p className="text-gray-600 text-sm">
                        <TypewriterText text="Fully compliant with healthcare regulations" speed={30} />
                      </p>
                      <Badge variant="outline" className="mt-2 bg-green-50 text-green-700 border-green-200">
                        <FileText className="w-3 h-3 mr-1" />
                        Certified Secure
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </SlideInText>

          <Separator className="animate-shimmer bg-gradient-to-r from-transparent via-gray-300 to-transparent h-px" />

          {/* Enhanced Consent Question */}
          <SlideInText direction="up" delay={1800}>
            <Card className="border-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 via-purple-100/30 to-pink-100/30 animate-gradient-x"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

              <CardContent className="p-10 text-center relative z-10">
                <div className="mb-8">
                  <FloatingText className="inline-block mb-6">
                    <HolographicImage
                      src="/placeholder.svg?height=100&width=100&text=🏥"
                      alt="Medical Shield"
                      className="w-20 h-20 mx-auto"
                    />
                  </FloatingText>

                  <h2 className="text-3xl font-black text-gray-800 mb-4 animate-text-focus-in">
                    <AnimatedGradientText colors={["#1e40af", "#7c3aed", "#dc2626", "#059669"]}>
                      I would like to ask you some questions before you visit the doctor.
                    </AnimatedGradientText>
                  </h2>

                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    <TypewriterText
                      text="This intelligent assessment helps us provide you with the most personalized and effective healthcare experience possible."
                      speed={25}
                    />
                  </p>

                  <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border-2 border-gradient-to-r from-blue-200 to-purple-200 inline-block animate-bounce-in shadow-xl">
                    <div className="flex items-center justify-center mb-3">
                      <Sparkles className="w-6 h-6 text-purple-500 mr-2 animate-pulse" />
                      <Star className="w-6 h-6 text-yellow-500 mr-2 animate-pulse" />
                      <Heart className="w-6 h-6 text-red-500 animate-pulse" />
                    </div>
                    <p className="text-xl font-bold">
                      <NeonText color="#7c3aed">Do you agree to proceed with the pre-consultation assessment?</NeonText>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </SlideInText>

          {/* Premium Action Buttons */}
          <SlideInText direction="up" delay={2200}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                onClick={() => onConsent(true)}
                size="lg"
                className="relative bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white font-bold py-8 px-12 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-110 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute -inset-2 bg-gradient-to-r from-green-400 to-teal-400 rounded-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300 blur-lg"></div>
                <div className="relative z-10 flex items-center">
                  <CheckCircle className="w-8 h-8 mr-4 group-hover:animate-spin" />
                  <div className="text-left">
                    <div className="text-xl font-black">
                      <GlowText glowColor="#ffffff">✨ Yes, Let's Begin!</GlowText>
                    </div>
                    <div className="text-sm opacity-90 font-medium">
                      <TypewriterText text="Start my smart health assessment" speed={80} />
                    </div>
                  </div>
                </div>
              </Button>

              <Button
                onClick={() => onConsent(false)}
                variant="outline"
                size="lg"
                className="relative border-3 border-gray-300 hover:border-gray-400 text-gray-700 font-bold py-8 px-12 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-3 hover:scale-110 bg-white/90 backdrop-blur-sm group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 flex items-center">
                  <XCircle className="w-8 h-8 mr-4 group-hover:animate-pulse" />
                  <div className="text-left">
                    <div className="text-xl font-black">Maybe Later</div>
                    <div className="text-sm opacity-70 font-medium">
                      <TypewriterText text="I'll come back when ready" speed={80} />
                    </div>
                  </div>
                </div>
              </Button>
            </div>
          </SlideInText>

          {/* Premium Trust Indicators */}
          <SlideInText direction="up" delay={2600}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-gray-200">
              <div className="text-center group">
                <div className="relative mb-3">
                  <FloatingGlowImage
                    src="/placeholder.svg?height=50&width=50&text=🔐"
                    alt="Encryption"
                    className="w-12 h-12 mx-auto"
                    glowColor="#3b82f6"
                  />
                </div>
                <Badge
                  variant="outline"
                  className="text-lg font-bold px-4 py-2 group-hover:animate-bounce bg-blue-50 border-blue-200"
                >
                  <NeonText color="#3b82f6">256-bit</NeonText>
                </Badge>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  <TypewriterText text="Military Encryption" speed={60} />
                </div>
              </div>

              <div className="text-center group">
                <div className="relative mb-3">
                  <FloatingGlowImage
                    src="/placeholder.svg?height=50&width=50&text=⚡"
                    alt="Speed"
                    className="w-12 h-12 mx-auto"
                    glowColor="#10b981"
                  />
                </div>
                <Badge
                  variant="outline"
                  className="text-lg font-bold px-4 py-2 group-hover:animate-bounce bg-green-50 border-green-200"
                >
                  <NeonText color="#10b981">99.9%</NeonText>
                </Badge>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  <TypewriterText text="System Uptime" speed={60} />
                </div>
              </div>

              <div className="text-center group">
                <div className="relative mb-3">
                  <FloatingGlowImage
                    src="/placeholder.svg?height=50&width=50&text=🏆"
                    alt="Compliance"
                    className="w-12 h-12 mx-auto"
                    glowColor="#f59e0b"
                  />
                </div>
                <Badge
                  variant="outline"
                  className="text-lg font-bold px-4 py-2 group-hover:animate-bounce bg-yellow-50 border-yellow-200"
                >
                  <NeonText color="#f59e0b">HIPAA</NeonText>
                </Badge>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  <TypewriterText text="Fully Compliant" speed={60} />
                </div>
              </div>

              <div className="text-center group">
                <div className="relative mb-3">
                  <FloatingGlowImage
                    src="/placeholder.svg?height=50&width=50&text=⭐"
                    alt="Rating"
                    className="w-12 h-12 mx-auto"
                    glowColor="#8b5cf6"
                  />
                </div>
                <Badge
                  variant="outline"
                  className="text-lg font-bold px-4 py-2 group-hover:animate-bounce bg-purple-50 border-purple-200"
                >
                  <NeonText color="#8b5cf6">4.9★</NeonText>
                </Badge>
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  <TypewriterText text="Patient Rating" speed={60} />
                </div>
              </div>
            </div>
          </SlideInText>
        </CardContent>
      </Card>
    </div>
  )
}
