"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/Button"

export function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 1000], [0, -150])
  const y2 = useTransform(scrollY, [0, 1000], [0, -300])
  const opacity = useTransform(scrollY, [0, 500], [1, 0])
  const scale = useTransform(scrollY, [0, 500], [1, 0.9])

  return (
    <section className="relative min-h-[100vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/5 to-transparent pointer-events-none" />
      
      {/* Abstract Background Shapes */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 left-10 w-[40vw] max-w-[400px] aspect-square bg-brand-primary/10 rounded-full blur-[100px] mix-blend-multiply" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 right-10 w-[50vw] max-w-[500px] aspect-square bg-brand-gold/10 rounded-full blur-[100px] mix-blend-multiply" 
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <motion.div 
            style={{ opacity, scale }}
            className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left pt-10 lg:pt-0"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center rounded-full border border-brand-primary/20 bg-brand-primary/5 px-4 py-1.5 mb-6"
            >
              <span className="text-sm font-semibold text-brand-primary">
                A Legacy of 35 Years
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-text-primary leading-[1.1] tracking-tight mb-6"
            >
              One Crunch <br className="hidden md:block" />
              <span className="text-brand-primary relative">
                at a Time.
                <motion.span 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                  className="absolute bottom-1 lg:bottom-2 left-0 w-full h-3 lg:h-5 bg-brand-gold/40 -z-10 origin-left"
                />
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-text-secondary mb-10 max-w-xl"
            >
              Premium biscuits, irresistible cakes, and authentic namkeen crafted with passion for India and the world. Experience the Aakriti standard.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Button asChild size="lg" className="w-full sm:w-auto text-lg px-8 rounded-full shadow-lg shadow-brand-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all">
                <Link href="/products">
                  Explore Products
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 rounded-full border-2 hover:bg-brand-primary/5 hover:text-brand-primary bg-white/50 backdrop-blur-sm">
                <Link href="/become-distributor">
                  Partner With Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Floating Product Composition */}
          <div className="w-full lg:w-1/2 relative h-[50vh] lg:h-[80vh] flex items-center justify-center">
            
            {/* Center Product (Hero) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.4 }}
              className="absolute z-30 w-[60%] lg:w-[70%] max-w-[400px]"
            >
              <motion.img
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                src="https://www.aakritisnacks.com/uploads/biscuits/jeera-hit.jpg" 
                alt="Jeera Hit Biscuits"
                className="w-full h-auto drop-shadow-2xl"
              />
            </motion.div>

            {/* Left Product */}
            <motion.div
              initial={{ opacity: 0, x: 100, y: 100, rotate: 0 }}
              animate={{ opacity: 1, x: "-40%", y: "20%", rotate: -15 }}
              transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.3 }}
              className="absolute z-20 w-[45%] max-w-[250px]"
            >
              <motion.img
                animate={{ y: [-5, 5, -5], rotate: [-15, -12, -15] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                src="https://www.aakritisnacks.com/uploads/biscuits/cream-chocolate.jpg" 
                alt="Cream Chocolate"
                className="w-full h-auto drop-shadow-xl"
              />
            </motion.div>

            {/* Right Product */}
            <motion.div
              initial={{ opacity: 0, x: -100, y: -50, rotate: 0 }}
              animate={{ opacity: 1, x: "40%", y: "-30%", rotate: 10 }}
              transition={{ duration: 1, delay: 0.4, type: "spring", bounce: 0.3 }}
              className="absolute z-10 w-[40%] max-w-[220px]"
            >
              <motion.img
                animate={{ y: [-8, 8, -8], rotate: [10, 13, 10] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
                src="https://www.aakritisnacks.com/uploads/cakes/1.jpg" 
                alt="Cake Hitz"
                className="w-full h-auto drop-shadow-xl"
              />
            </motion.div>
            
            {/* Front Small Product (Namkeen) */}
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.5 }}
              animate={{ opacity: 1, y: "60%", x: "30%", scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
              className="absolute z-40 w-[35%] max-w-[180px]"
            >
              <motion.img
                animate={{ y: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.5 }}
                src="https://www.aakritisnacks.com/images/product/namkeen/1.png" 
                alt="Aloo Bhujia"
                className="w-full h-auto drop-shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-text-light"
      >
        <span className="text-xs uppercase tracking-widest font-semibold mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
