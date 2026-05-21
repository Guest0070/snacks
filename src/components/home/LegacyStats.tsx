"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { StatsCounter } from "@/components/ui/StatsCounter"
import { company } from "@/data/company"
import { ShieldCheck, Award, Factory, Globe2 } from "lucide-react"

export function LegacyStats() {
  return (
    <section className="py-24 bg-[#111111] text-white relative overflow-hidden border-y-4 border-brand-gold">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[url('https://www.aakritisnacks.com/images/products-5.jpg')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#111111]/90 to-black/80" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center rounded-full border border-brand-gold/30 bg-brand-gold/10 px-4 py-1.5 mb-6 text-brand-gold text-sm font-semibold tracking-wider uppercase"
            >
              Since {company.founded}
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-6"
            >
              Building Trust, <br />
              <span className="text-brand-gold">One Crunch at a Time.</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg"
            >
              What started in {company.founded} as a vision by {company.founders} has now grown into a massive enterprise. 
              With a fully automated manufacturing unit and an uncompromising commitment to quality, Aakriti Snacks is a household name across India.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-6"
            >
              <div className="flex items-start">
                <ShieldCheck className="w-8 h-8 text-brand-gold mr-3 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">FSSAI Certified</h4>
                  <p className="text-sm text-slate-400">Multi-stage quality checks</p>
                </div>
              </div>
              <div className="flex items-start">
                <Factory className="w-8 h-8 text-brand-gold mr-3 shrink-0" />
                <div>
                  <h4 className="font-bold text-white mb-1">Fully Automated</h4>
                  <p className="text-sm text-slate-400">State-of-the-art facility</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden backdrop-blur-sm border border-white/10">
            <div className="bg-[#1A1A1A] hover:bg-[#222222] transition-colors">
              <StatsCounter 
                value={company.stats.years} 
                label="Years of Legacy" 
                suffix="+"
              />
            </div>
            <div className="bg-[#1A1A1A] hover:bg-[#222222] transition-colors">
              <StatsCounter 
                value={company.stats.distributors} 
                label="Distributors" 
                suffix="+" 
              />
            </div>
            <div className="bg-[#1A1A1A] hover:bg-[#222222] transition-colors">
              <StatsCounter 
                value={company.stats.products} 
                label="Premium Products" 
                suffix="+" 
              />
            </div>
            <div className="bg-[#1A1A1A] hover:bg-[#222222] transition-colors">
              <StatsCounter 
                value={company.stats.states} 
                label="States Coverage" 
                suffix="+" 
              />
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
