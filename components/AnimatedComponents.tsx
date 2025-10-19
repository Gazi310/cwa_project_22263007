"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Loader2, CheckCircle, AlertCircle, Trophy } from "lucide-react"

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: "slide-up" | "slide-left" | "slide-right" | "fade" | "bounce"
}

export function AnimatedCard({ children, className = "", delay = 0, animation = "slide-up" }: AnimatedCardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  const animationClass = {
    "slide-up": "animate-slide-in-up",
    "slide-left": "animate-slide-in-left",
    "slide-right": "animate-slide-in-right",
    fade: "animate-fade-in",
    bounce: "animate-bounce-in",
  }[animation]

  return <div className={`${isVisible ? animationClass : "opacity-0"} ${className}`}>{children}</div>
}

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"
  text?: string
}

export function LoadingSpinner({ size = "md", text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <Loader2 className={`${sizeClasses[size]} animate-spin`} />
      {text && <span className="text-sm text-muted-foreground">{text}</span>}
    </div>
  )
}

export function LoadingDots() {
  return (
    <div className="loading-dots">
      <span></span>
      <span></span>
      <span></span>
    </div>
  )
}

interface SkeletonProps {
  className?: string
  lines?: number
}

export function Skeleton({ className = "", lines = 1 }: SkeletonProps) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={`loading-skeleton rounded h-4 ${className}`} />
      ))}
    </div>
  )
}

interface AnimatedProgressProps {
  value: number
  max?: number
  className?: string
  showGlow?: boolean
}

export function AnimatedProgress({ value, max = 100, className = "", showGlow = false }: AnimatedProgressProps) {
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimatedValue(value), 100)
    return () => clearTimeout(timer)
  }, [value])

  return (
    <div className={`progress-bar ${showGlow ? "progress-bar-glow" : ""} ${className}`}>
      <Progress value={animatedValue} max={max} />
    </div>
  )
}

interface NotificationProps {
  type: "success" | "error" | "warning" | "info"
  title: string
  message: string
  onClose?: () => void
}

export function AnimatedNotification({ type, title, message, onClose }: NotificationProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    if (onClose) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        setTimeout(onClose, 300)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [onClose])

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    warning: AlertCircle,
    info: AlertCircle,
  }

  const colors = {
    success: "border-accent bg-accent/10 text-accent-foreground",
    error: "border-destructive bg-destructive/10 text-destructive-foreground",
    warning: "border-yellow-500 bg-yellow-500/10 text-yellow-700",
    info: "border-blue-500 bg-blue-500/10 text-blue-700",
  }

  const Icon = icons[type]

  return (
    <Card
      className={`
      ${colors[type]} 
      ${isVisible ? "animate-slide-in-right" : "animate-slide-in-left opacity-0"}
      transition-all duration-300 card-hover
    `}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Icon className="h-5 w-5 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold">{title}</h4>
            <p className="text-sm opacity-90">{message}</p>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsVisible(false)
                setTimeout(onClose, 300)
              }}
              className="h-6 w-6 p-0 hover-scale"
            >
              ×
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

interface FloatingActionButtonProps {
  onClick: () => void
  icon: React.ReactNode
  label?: string
  className?: string
}

export function FloatingActionButton({ onClick, icon, label, className = "" }: FloatingActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      className={`
        fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg
        button-hover hover-lift animate-float
        ${className}
      `}
      title={label}
    >
      {icon}
    </Button>
  )
}

interface AchievementBadgeProps {
  title: string
  description: string
  icon: React.ReactNode
  unlocked: boolean
  delay?: number
}

export function AchievementBadge({ title, description, icon, unlocked, delay = 0 }: AchievementBadgeProps) {
  const [showUnlock, setShowUnlock] = useState(false)

  useEffect(() => {
    if (unlocked) {
      const timer = setTimeout(() => setShowUnlock(true), delay)
      return () => clearTimeout(timer)
    }
  }, [unlocked, delay])

  return (
    <Card
      className={`
      ${unlocked ? "border-accent bg-accent/10" : "border-muted bg-muted/50"}
      ${showUnlock ? "animate-bounce-in" : ""}
      card-hover transition-all duration-300
    `}
    >
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div
            className={`
            p-2 rounded-full
            ${unlocked ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"}
            ${showUnlock ? "animate-glow-border" : ""}
          `}
          >
            {icon}
          </div>
          <div className="flex-1">
            <h4 className={`font-semibold ${unlocked ? "text-accent-foreground" : "text-muted-foreground"}`}>
              {title}
            </h4>
            <p className="text-sm opacity-75">{description}</p>
          </div>
          {unlocked && (
            <Badge variant="default" className="animate-fade-in">
              <Trophy className="h-3 w-3 mr-1" />
              Unlocked
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

interface CounterProps {
  value: number
  duration?: number
  suffix?: string
  className?: string
}

export function AnimatedCounter({ value, duration = 1000, suffix = "", className = "" }: CounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [value, duration])

  return (
    <span className={`font-bold ${className}`}>
      {count}
      {suffix}
    </span>
  )
}
