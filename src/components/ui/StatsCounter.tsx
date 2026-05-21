"use client"

import * as React from "react"
import { motion, useInView, useSpring, useTransform } from "framer-motion"

interface StatsCounterProps {
  value: number
  label: string
  suffix?: string
  prefix?: string
  duration?: number
}

export function StatsCounter({ 
  value, 
  label, 
  suffix = "", 
  prefix = "",
  duration = 2 
}: StatsCounterProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  })

  const display = useTransform(spring, (current) => Math.round(current))

  React.useEffect(() => {
    if (isInView) {
      spring.set(value)
    }
  }, [isInView, spring, value])

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center" ref={ref}>
      <div className="flex items-baseline justify-center mb-2">
        {prefix && <span className="text-3xl md:text-4xl font-bold text-brand-gold mr-1">{prefix}</span>}
        <motion.span className="text-4xl md:text-6xl font-serif font-bold text-brand-primary">
          {display}
        </motion.span>
        {suffix && <span className="text-3xl md:text-4xl font-bold text-brand-primary ml-1">{suffix}</span>}
      </div>
      <p className="text-sm md:text-base font-semibold text-text-secondary uppercase tracking-wider">
        {label}
      </p>
    </div>
  )
}
