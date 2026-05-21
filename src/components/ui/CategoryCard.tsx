"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface CategoryCardProps {
  id: string
  name: string
  slug: string
  description: string
  image: string
  gradient: string
  index?: number
}

export function CategoryCard({
  name,
  slug,
  description,
  image,
  gradient,
  index = 0
}: CategoryCardProps) {
  return (
    <Link href={`/products/${slug}`} className="block h-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -8 }}
        className={cn(
          "group relative h-full min-h-[320px] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300",
          "flex flex-col justify-end bg-gradient-to-br",
          gradient
        )}
      >
        {/* Background Image/Pattern Overlay */}
        <div className="absolute inset-0 bg-white/20 group-hover:bg-transparent transition-colors duration-500" />
        
        {/* Product Image */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            className="w-full h-full p-8 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
          >
            <img
              src={image}
              alt={name}
              className="max-h-[80%] max-w-[80%] object-contain drop-shadow-2xl translate-y-[-10%] group-hover:translate-y-[-15%] transition-transform duration-500"
            />
          </motion.div>
        </div>

        {/* Content Glassmorphism Card */}
        <div className="relative m-4 md:m-6 p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-white/50 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-serif text-2xl font-bold text-text-primary">{name}</h3>
            <div className="w-10 h-10 rounded-full bg-brand-primary text-white flex items-center justify-center transform -rotate-45 group-hover:rotate-0 transition-transform duration-300">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
          <p className="text-text-secondary text-sm line-clamp-2">
            {description}
          </p>
        </div>
      </motion.div>
    </Link>
  )
}
