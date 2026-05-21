import { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import { company } from "@/data/company"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us | Aakriti Snacks",
  description: "Get in touch with Aakriti Snacks for business inquiries, distribution opportunities, or general feedback.",
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Get In Touch" 
            subtitle="We'd love to hear from you"
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mt-12">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start group hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mr-4 shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors text-brand-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary mb-2">Corporate Office & Works</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{company.address}</p>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start group hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mr-4 shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors text-brand-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary mb-2">Phone</h3>
                  <a href={`tel:${company.phone}`} className="text-text-secondary text-sm hover:text-brand-primary transition-colors block mb-1">{company.phone}</a>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start group hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mr-4 shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors text-brand-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary mb-2">Email</h3>
                  <a href={`mailto:${company.email}`} className="text-text-secondary text-sm hover:text-brand-primary transition-colors block">{company.email}</a>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start group hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center mr-4 shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors text-brand-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-text-primary mb-2">Business Hours</h3>
                  <p className="text-text-secondary text-sm">Monday - Saturday<br/>9:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
                
                <h3 className="text-3xl font-serif font-bold text-text-primary mb-2">Send a Message</h3>
                <p className="text-text-secondary mb-8">Fill out the form below and our team will get back to you shortly.</p>
                
                <form className="space-y-6 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-text-primary">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-medium text-text-primary">Phone Number</label>
                      <input 
                        type="tel" 
                        id="phone" 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-text-primary">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-text-primary">Subject</label>
                    <select 
                      id="subject" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                    >
                      <option>General Inquiry</option>
                      <option>Distributorship</option>
                      <option>Export Inquiry</option>
                      <option>Feedback/Complaint</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-text-primary">Message</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>
                  
                  <Button type="button" size="lg" className="w-full sm:w-auto shadow-md">
                    Send Message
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
