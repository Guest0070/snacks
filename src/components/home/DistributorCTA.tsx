"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import { ArrowRight, TrendingUp, Handshake, Box } from "lucide-react"

export function DistributorCTA() {
  return (
    <section className="py-24 bg-brand-primary relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-primary-dark/30 blur-[100px] rounded-full transform translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-brand-gold/20 blur-[120px] rounded-full transform -translate-x-1/3" />
      
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} 
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 md:p-12 lg:p-16 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                Grow Your Business With <span className="text-brand-gold">Aakriti</span>
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-lg leading-relaxed">
                Join our expansive network of 500+ successful distributors across India. Benefit from our premium product range, high margins, and strong brand recall.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center text-white font-medium">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                    <TrendingUp className="w-5 h-5 text-brand-gold" />
                  </div>
                  High ROI & Attractive Margins
                </li>
                <li className="flex items-center text-white font-medium">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                    <Box className="w-5 h-5 text-brand-gold" />
                  </div>
                  50+ High-Demand SKUs
                </li>
                <li className="flex items-center text-white font-medium">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4">
                    <Handshake className="w-5 h-5 text-brand-gold" />
                  </div>
                  Dedicated Marketing Support
                </li>
              </ul>
              
              <Button asChild variant="gold" size="lg" className="text-lg px-8 shadow-xl shadow-black/20">
                <Link href="/become-distributor">
                  Submit Inquiry <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8 }}
              className="relative hidden lg:block h-[500px]"
            >
              <img 
                src="https://www.aakritisnacks.com/images/products-6.jpg" 
                alt="Aakriti Snacks Products" 
                className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary-dark/80 to-transparent rounded-2xl" />
              
              {/* Floating Element */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute -left-12 bottom-12 bg-white rounded-2xl p-6 shadow-xl border border-slate-100 max-w-[250px]"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">Rapid Growth</h4>
                    <p className="text-xs text-slate-500">Pan-India Expansion</p>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: "85%" }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-brand-primary" 
                  />
                </div>
              </motion.div>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  )
}
