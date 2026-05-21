import { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { company } from "@/data/company"
import { CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Story | Aakriti Snacks",
  description: "Learn about the legacy of Aakriti Snacks, crafting flavours and building trust since 1990.",
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-32 pb-24">
        
        {/* Hero Section for About */}
        <div className="container mx-auto px-4 md:px-6 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <SectionHeading 
                title="Our Story" 
                subtitle={`Since ${company.founded}`}
                centered={false}
                className="mb-8"
              />
              <p className="text-xl text-text-secondary leading-relaxed mb-6 font-medium text-brand-saffron">
                {company.mission}
              </p>
              <p className="text-lg text-text-secondary leading-relaxed mb-6">
                What began as a modest vision in {company.founded} under the name Manish Food Product has today blossomed into a pan-India FMCG powerhouse. Founded by {company.founders}, Aakriti Snacks was built on a simple philosophy: never compromise on quality and always deliver authentic Indian flavors.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed mb-8">
                Today, operating from our state-of-the-art automated manufacturing facility in Raipur, Chhattisgarh, we are proud to serve millions of consumers across {company.stats.states}+ states. 
              </p>
              
              <ul className="space-y-4">
                {[
                  "Fully Automated Manufacturing Unit",
                  "Stringent Quality Control (FSSAI Certified)",
                  "Extensive Distribution Network",
                  "Innovative Product Range"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-text-primary font-medium">
                    <CheckCircle2 className="text-brand-primary w-5 h-5 mr-3 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-brand-primary/10 rounded-3xl transform translate-x-4 translate-y-4 -z-10" />
              <img 
                src="https://www.aakritisnacks.com/images/products-4.jpg" 
                alt="Aakriti Snacks Heritage"
                className="rounded-3xl shadow-2xl object-cover aspect-[4/3] w-full"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <p className="text-5xl font-bold text-brand-gold font-serif mb-2">{company.stats.years}+</p>
                <p className="text-sm uppercase tracking-wider font-bold text-text-secondary">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-white py-24 border-y border-slate-200">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-brand-primary/20 transition-colors" />
                <h3 className="text-3xl font-serif font-bold text-text-primary mb-6">Our Vision</h3>
                <p className="text-lg text-text-secondary leading-relaxed">
                  {company.vision}
                </p>
              </div>
              <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10 group-hover:bg-brand-gold/20 transition-colors" />
                <h3 className="text-3xl font-serif font-bold text-text-primary mb-6">Our Mission</h3>
                <p className="text-lg text-text-secondary leading-relaxed">
                  To consistently deliver premium quality snacks, biscuits, and bakery products that bring joy to families, while maintaining the highest standards of hygiene and automated manufacturing.
                </p>
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </>
  )
}
