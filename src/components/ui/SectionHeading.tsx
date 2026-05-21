"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  subtitle?: string
  centered?: boolean
  light?: boolean
}

export function SectionHeading({ 
  title, 
  subtitle, 
  centered = true, 
  light = false,
  className, 
  ...props 
}: SectionHeadingProps) {
  return (
    <div 
      className={cn(
        "mb-12 md:mb-16",
        centered ? "text-center" : "text-left",
        className
      )}
      {...props}
    >
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className={cn(
            "block mb-3 text-sm font-bold tracking-widest uppercase",
            light ? "text-amber-300" : "text-brand-saffron"
          )}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={cn(
          "font-serif text-3xl md:text-5xl font-bold leading-tight",
          light ? "text-white" : "text-text-primary"
        )}
      >
        {title}
      </motion.h2>
      
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className={cn(
          "h-1 w-24 mt-6",
          centered ? "mx-auto" : "ml-0",
          light ? "bg-amber-300/50" : "bg-brand-primary"
        )}
      />
    </div>
  )
}
