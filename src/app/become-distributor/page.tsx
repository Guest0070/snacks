import { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { company } from "@/data/company"
import { TrendingUp, Truck, ShieldCheck, PieChart, Users, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Become a Distributor | Aakriti Snacks",
  description: "Join Aakriti Snacks' network of 500+ successful distributors across India. High ROI and dedicated support.",
}

export default function BecomeDistributorPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-32 pb-24">
        
        {/* Hero Section */}
        <div className="container mx-auto px-4 md:px-6 mb-20">
          <div className="bg-brand-primary rounded-3xl overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 bg-[url('https://www.aakritisnacks.com/images/products-5.jpg')] bg-cover bg-center opacity-10 mix-blend-luminosity" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-primary-dark via-brand-primary to-transparent opacity-90" />
            
            <div className="relative z-10 p-10 md:p-16 lg:p-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="text-white">
                <span className="inline-block py-1 px-3 rounded-full bg-brand-gold/20 text-brand-gold text-sm font-bold uppercase tracking-wider border border-brand-gold/30 mb-6">
                  Partnership Opportunity
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-6">
                  Build a Profitable Business with <span className="text-brand-gold">Aakriti</span>
                </h1>
                <p className="text-lg text-white/90 mb-8 leading-relaxed max-w-lg">
                  Join a legacy of {company.stats.years} years. We are actively seeking dynamic distributors to expand our presence across India. 
                  Tap into the booming FMCG snack market with a trusted brand.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center text-sm font-medium">
                    <CheckCircle2 className="text-brand-gold w-5 h-5 mr-2" /> {company.stats.distributors}+ Active Distributors
                  </div>
                  <div className="flex items-center text-sm font-medium">
                    <CheckCircle2 className="text-brand-gold w-5 h-5 mr-2" /> {company.stats.states} States Covered
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Why Partner With Us?" 
            subtitle="The Aakriti Advantage"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              { icon: TrendingUp, title: "High Margins & ROI", desc: "Our competitive pricing structure ensures healthy margins for distributors at every level." },
              { icon: ShieldCheck, title: "Premium Quality", desc: "FSSAI certified, fully automated manufacturing guarantees consistent taste and quality." },
              { icon: PieChart, title: "Wide Range of SKUs", desc: "From ₹5 impulse packs to family packs across 50+ varieties of biscuits, cakes, and namkeen." },
              { icon: Truck, title: "Reliable Supply Chain", desc: "Robust logistics network ensuring timely deliveries to maintain your inventory levels." },
              { icon: Users, title: "Marketing Support", desc: "Comprehensive ATL/BTL marketing support to drive consumer demand in your territory." },
              { icon: CheckCircle2, title: "Brand Legacy", desc: `Leverage ${company.stats.years} years of consumer trust and brand recall in the Indian market.` }
            ].map((benefit, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{benefit.title}</h3>
                <p className="text-text-secondary leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>

          {/* Inquiry Form */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3">
              <div className="bg-[#1A1A1A] p-10 text-white md:col-span-1">
                <h3 className="font-serif text-2xl font-bold mb-4">Distributor Requirements</h3>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <span className="text-brand-gold mr-3">•</span>
                    <span className="text-sm text-slate-300">Adequate godown/warehouse space</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-gold mr-3">•</span>
                    <span className="text-sm text-slate-300">Investment capacity for stock</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-gold mr-3">•</span>
                    <span className="text-sm text-slate-300">Distribution vehicle(s)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-brand-gold mr-3">•</span>
                    <span className="text-sm text-slate-300">Experience in FMCG (preferred)</span>
                  </li>
                </ul>
                <div className="pt-8 border-t border-white/10">
                  <p className="text-sm text-slate-400 mb-2">Direct Inquiry:</p>
                  <a href={`tel:${company.phone}`} className="text-xl font-bold text-brand-gold hover:text-white transition-colors">{company.phone}</a>
                </div>
              </div>
              
              <div className="p-10 md:col-span-2">
                <h3 className="font-bold text-2xl text-text-primary mb-2">Apply for Distributorship</h3>
                <p className="text-text-secondary text-sm mb-8">Submit your details and our sales head will contact you within 24 hours.</p>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-primary">Applicant Name *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-primary">Firm/Company Name *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-primary">Mobile Number *</label>
                      <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-text-primary">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="space-y-2 sm:col-span-1">
                      <label className="text-sm font-medium text-text-primary">State *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                    <div className="space-y-2 sm:col-span-1">
                      <label className="text-sm font-medium text-text-primary">City/District *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                    <div className="space-y-2 sm:col-span-1">
                      <label className="text-sm font-medium text-text-primary">Pincode *</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none" required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-text-primary">Current FMCG Experience (Briefly)</label>
                    <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary outline-none resize-none"></textarea>
                  </div>
                  
                  <Button type="button" size="lg" className="w-full shadow-md">
                    Submit Application
                  </Button>
                </form>
              </div>
            </div>
          </div>
          
        </div>
      </main>
      <Footer />
    </>
  )
}
