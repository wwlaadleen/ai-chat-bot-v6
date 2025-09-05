"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { CalendarDays, Sparkles, Heart, Briefcase, User, Star, ChevronRight } from "lucide-react"

type Gender = "male" | "female" | "other" | null
type Screen = "gender" | "info" | "loading" | "results"

interface UserData {
  gender: Gender
  name: string
  birthDate: string
}

export default function AstrologyBot() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("gender")
  const [userData, setUserData] = useState<UserData>({
    gender: null,
    name: "",
    birthDate: "",
  })
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [loadingText, setLoadingText] = useState("Analyzing your cosmic energy...")

  useEffect(() => {
    if (currentScreen === "loading") {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setTimeout(() => setCurrentScreen("results"), 800)
            return 100
          }
          return prev + 1.5
        })
      }, 80)

      const textInterval = setInterval(() => {
        const texts = [
          "Analyzing your cosmic energy...",
          "Consulting the stars...",
          "Reading your natal chart...",
          "Connecting with celestial wisdom...",
          "Preparing your personalized insights...",
        ]
        setLoadingText(texts[Math.floor(Math.random() * texts.length)])
      }, 2000)

      return () => {
        clearInterval(interval)
        clearInterval(textInterval)
      }
    }
  }, [currentScreen])

  const handleGenderSelect = (gender: Gender) => {
    setUserData((prev) => ({ ...prev, gender }))
  }

  const handleContinueFromGender = () => {
    if (userData.gender) {
      setCurrentScreen("info")
    }
  }

  const handleContinueFromInfo = () => {
    if (userData.name && userData.birthDate) {
      setCurrentScreen("loading")
      setLoadingProgress(0)
    }
  }

  const handleLearnMore = () => {
    setShowPurchaseModal(true)
  }

  const canContinueFromGender = userData.gender !== null
  const canContinueFromInfo = userData.name.trim() !== "" && userData.birthDate !== ""

  const CustomButton = ({
    onClick,
    disabled = false,
    children,
    variant = "primary",
  }: {
    onClick: () => void
    disabled?: boolean
    children: React.ReactNode
    variant?: "primary" | "secondary" | "outline"
  }) => {
    const getButtonStyles = () => {
      if (disabled) {
        return {
          backgroundColor: "#9ca3af",
          color: "#ffffff",
          cursor: "not-allowed",
          opacity: 0.6,
        }
      }

      switch (variant) {
        case "secondary":
          return {
            backgroundColor: "#ffffff",
            color: "#059669",
            border: "none",
          }
        case "outline":
          return {
            backgroundColor: "transparent",
            color: "#475569",
            border: "1px solid #e2e8f0",
          }
        default:
          return {
            backgroundColor: "#059669",
            color: "#ffffff",
            border: "none",
          }
      }
    }

    return (
      <div
        onClick={disabled ? undefined : onClick}
        style={getButtonStyles()}
        className="w-full py-4 rounded-2xl font-semibold text-base ios-shadow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center text-center"
      >
        {children}
      </div>
    )
  }

  if (currentScreen === "gender") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-6">
        {/* Mobile container with iOS styling */}
        <div className="w-full max-w-sm mx-auto">
          <div className="glass-card rounded-3xl p-8 ios-shadow-lg">
            <div className="text-center space-y-6">
              {/* App icon */}
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto ios-shadow">
                <Sparkles className="w-10 h-10 text-white" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-foreground">Choose your gender</h1>
                <p className="text-muted-foreground text-sm">Help us personalize your cosmic reading</p>
              </div>

              {/* Gender options with iOS card style */}
              <div className="space-y-3">
                {[
                  { value: "male", emoji: "👨", label: "Male" },
                  { value: "female", emoji: "👩", label: "Female" },
                  { value: "other", emoji: "🌈", label: "Other" },
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`glass-card rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                      userData.gender === option.value
                        ? "ring-2 ring-primary bg-primary/10 border-primary/30"
                        : "hover:bg-white/60"
                    }`}
                    onClick={() => handleGenderSelect(option.value as Gender)}
                  >
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center space-x-4">
                        <span className="text-2xl">{option.emoji}</span>
                        <span className="font-semibold text-foreground">{option.label}</span>
                      </div>
                      {userData.gender === option.value && (
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue button */}
              <CustomButton onClick={handleContinueFromGender} disabled={!canContinueFromGender}>
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentScreen === "info") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-6">
        <div className="w-full max-w-sm mx-auto">
          <div className="glass-card rounded-3xl p-8 ios-shadow-lg">
            <div className="text-center space-y-6">
              {/* Header */}
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto ios-shadow">
                <User className="w-10 h-10 text-white" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-foreground">Tell us about yourself</h1>
                <p className="text-muted-foreground text-sm">We need these details for your personalized reading</p>
              </div>

              {/* Form fields */}
              <div className="space-y-4">
                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-foreground">Full Name</label>
                  <div className="glass-card rounded-xl p-4">
                    <Input
                      type="text"
                      placeholder="Enter your full name"
                      value={userData.name}
                      onChange={(e) => setUserData((prev) => ({ ...prev, name: e.target.value }))}
                      className="border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus:ring-0 p-0 text-base"
                    />
                  </div>
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-sm font-semibold text-foreground">Date of Birth</label>
                  <div className="glass-card rounded-xl p-4 relative">
                    <Input
                      type="date"
                      value={userData.birthDate}
                      onChange={(e) => setUserData((prev) => ({ ...prev, birthDate: e.target.value }))}
                      className="border-0 bg-transparent text-foreground focus:ring-0 p-0 text-base w-full"
                    />
                    <CalendarDays className="absolute right-4 top-4 w-5 h-5 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Continue button */}
              <CustomButton onClick={handleContinueFromInfo} disabled={!canContinueFromInfo}>
                Continue
                <ChevronRight className="w-5 h-5 ml-2" />
              </CustomButton>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (currentScreen === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center p-6">
        <div className="w-full max-w-sm mx-auto">
          <div className="glass-card rounded-3xl p-8 ios-shadow-lg text-center space-y-8">
            {/* Animated AI icon */}
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center mx-auto ios-shadow">
                <Sparkles className="w-12 h-12 text-white animate-pulse" />
              </div>
              {/* Thinking dots animation */}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">{loadingText}</h2>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground font-medium">{Math.round(loadingProgress)}% complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-6">
      <div className="max-w-sm mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-foreground">Your Cosmic Profile</h1>
          <p className="text-muted-foreground text-sm">Unlock the secrets of your celestial blueprint</p>
        </div>

        {/* Results cards */}
        <div className="space-y-4">
          {/* AI Avatar Card */}
          <div
            className="glass-card rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ios-shadow-lg group"
            onClick={handleLearnMore}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center ios-shadow">
                  <User className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Your AI Avatar</h3>
                  <p className="text-muted-foreground text-sm">Personalized cosmic representation</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center py-2">
                <span className="text-sm text-primary font-semibold">Learn more</span>
              </div>
            </div>
          </div>

          {/* Natal Chart Card */}
          <div
            className="glass-card rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ios-shadow-lg group"
            onClick={handleLearnMore}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-blue-400 rounded-2xl flex items-center justify-center ios-shadow">
                  <Star className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Natal Chart</h3>
                  <p className="text-muted-foreground text-sm">Your complete astrological blueprint</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center py-2">
                <span className="text-sm text-primary font-semibold">Learn more</span>
              </div>
            </div>
          </div>

          {/* Love Predictions Card */}
          <div
            className="glass-card rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ios-shadow-lg group"
            onClick={handleLearnMore}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-red-400 rounded-2xl flex items-center justify-center ios-shadow">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Love Predictions</h3>
                  <p className="text-muted-foreground text-sm">Romance insights for next month</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center py-2">
                <span className="text-sm text-primary font-semibold">Learn more</span>
              </div>
            </div>
          </div>

          {/* Career Predictions Card */}
          <div
            className="glass-card rounded-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ios-shadow-lg group"
            onClick={handleLearnMore}
          >
            <div className="p-6">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-400 rounded-2xl flex items-center justify-center ios-shadow">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg">Career Predictions</h3>
                  <p className="text-muted-foreground text-sm">Professional insights for next month</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="text-center py-2">
                <span className="text-sm text-primary font-semibold">Learn more</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showPurchaseModal} onOpenChange={setShowPurchaseModal}>
        <DialogContent className="max-w-sm mx-auto glass-card border-0 rounded-3xl ios-shadow-lg p-0 overflow-hidden">
          <div className="p-6">
            <DialogHeader className="text-center space-y-4 pb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto ios-shadow">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-2">
                <DialogTitle className="text-xl font-bold text-foreground">Unlock Premium Access</DialogTitle>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Get unlimited access to personalized readings, AI chat sessions, and daily cosmic insights.
                </p>
              </div>
            </DialogHeader>

            <div className="space-y-5">
              <div className="glass-card rounded-2xl p-5 border border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
                <div className="text-center space-y-3">
                  <h4 className="font-bold text-foreground text-lg">Premium Access</h4>
                  <div className="text-3xl font-bold text-primary">
                    $9.99<span className="text-base text-muted-foreground font-medium">/month</span>
                  </div>
                  <div className="pt-1">
                    <ul className="text-sm text-muted-foreground space-y-2 text-left">
                      <li className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span className="font-medium">Unlimited AI chat sessions</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span className="font-medium">Daily personalized predictions</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span className="font-medium">Complete natal chart analysis</span>
                      </li>
                      <li className="flex items-center space-x-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                        <span className="font-medium">Compatibility readings</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <CustomButton onClick={() => {}}>Get Premium Access</CustomButton>
                <CustomButton onClick={() => setShowPurchaseModal(false)} variant="outline">
                  Maybe Later
                </CustomButton>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
