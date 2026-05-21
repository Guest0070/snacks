"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/Button"
import { cn } from "@/lib/utils"
import { company } from "@/data/company"
import { categories } from "@/data/categories"

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = React.useState(false)
  const pathname = usePathname()

  // Handle scroll effect
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false)
    setMegaMenuOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled 
            ? "bg-white/90 backdrop-blur-md shadow-sm py-3" 
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative z-50 flex items-center">
              <img 
                src={company.logo} 
                alt={company.name} 
                className={cn(
                  "transition-all duration-300",
                  isScrolled ? "h-12 md:h-14" : "h-14 md:h-16"
                )}
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <NavLink href="/" active={pathname === "/"}>Home</NavLink>
              <NavLink href="/about" active={pathname === "/about"}>About Us</NavLink>
              
              {/* Products Dropdown / Mega Menu Trigger */}
              <div 
                className="relative group"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button 
                  className={cn(
                    "flex items-center text-sm font-semibold transition-colors py-2",
                    pathname.startsWith("/products") || megaMenuOpen
                      ? "text-brand-primary"
                      : "text-text-primary hover:text-brand-primary"
                  )}
                >
                  Products <ChevronDown className={cn("ml-1 h-4 w-4 transition-transform duration-200", megaMenuOpen && "rotate-180")} />
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {megaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-[800px] pt-4"
                    >
                      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex">
                        <div className="w-1/3 bg-slate-50 p-8">
                          <h3 className="font-serif text-2xl font-bold text-brand-primary mb-4">Our Range</h3>
                          <p className="text-sm text-text-secondary mb-6">
                            Explore our wide variety of premium snacks, biscuits, and delicacies crafted with passion.
                          </p>
                          <Button asChild variant="outline" className="w-full">
                            <Link href="/products">View All Products</Link>
                          </Button>
                        </div>
                        <div className="w-2/3 p-8 grid grid-cols-2 gap-6">
                          {categories.map((cat) => (
                            <Link 
                              key={cat.id} 
                              href={`/products/${cat.slug}`}
                              className="group flex items-start p-3 -m-3 rounded-xl hover:bg-slate-50 transition-colors"
                            >
                              <div className="w-12 h-12 rounded-lg overflow-hidden bg-white shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                                <img src={cat.image} alt={cat.name} className="w-10 h-10 object-contain group-hover:scale-110 transition-transform" />
                              </div>
                              <div className="ml-4">
                                <h4 className="text-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors">{cat.name}</h4>
                                <p className="text-xs text-text-secondary line-clamp-1 mt-1">{cat.description}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <NavLink href="/private-manufacturing" active={pathname === "/private-manufacturing"}>Manufacturing</NavLink>
              <NavLink href="/contact" active={pathname === "/contact"}>Contact</NavLink>
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <Button asChild variant="gold" className="rounded-full shadow-md shadow-brand-gold/20 hover:shadow-brand-gold/40">
                <Link href="/become-distributor">Become a Distributor</Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="lg:hidden relative z-50 p-2 text-text-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-24 pb-6 px-6 overflow-y-auto"
          >
            <div className="flex flex-col space-y-6">
              <MobileNavLink href="/" active={pathname === "/"}>Home</MobileNavLink>
              <MobileNavLink href="/about" active={pathname === "/about"}>About Us</MobileNavLink>
              
              <div className="py-2 border-y border-slate-100">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Products</h4>
                <div className="grid grid-cols-1 gap-4 pl-4">
                  <MobileNavLink href="/products" active={pathname === "/products"}>All Products</MobileNavLink>
                  {categories.map(cat => (
                    <Link 
                      key={cat.id} 
                      href={`/products/${cat.slug}`}
                      className="text-lg font-medium text-text-secondary hover:text-brand-primary transition-colors flex items-center"
                    >
                      <img src={cat.image} className="w-8 h-8 object-contain mr-3" alt="" />
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <MobileNavLink href="/private-manufacturing" active={pathname === "/private-manufacturing"}>Manufacturing</MobileNavLink>
              <MobileNavLink href="/media" active={pathname === "/media"}>Media</MobileNavLink>
              <MobileNavLink href="/contact" active={pathname === "/contact"}>Contact Us</MobileNavLink>
              
              <div className="pt-6">
                <Button asChild variant="gold" className="w-full h-14 text-lg">
                  <Link href="/become-distributor">Become a Distributor</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function NavLink({ href, active, children }: { href: string, active: boolean, children: React.ReactNode }) {
  return (
    <Link 
      href={href}
      className={cn(
        "relative text-sm font-semibold transition-colors py-2 group",
        active ? "text-brand-primary" : "text-text-primary hover:text-brand-primary"
      )}
    >
      {children}
      <span 
        className={cn(
          "absolute bottom-0 left-0 w-full h-0.5 bg-brand-primary transform origin-left transition-transform duration-300",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </Link>
  )
}

function MobileNavLink({ href, active, children }: { href: string, active: boolean, children: React.ReactNode }) {
  return (
    <Link 
      href={href}
      className={cn(
        "text-2xl font-bold transition-colors",
        active ? "text-brand-primary" : "text-text-primary"
      )}
    >
      {children}
    </Link>
  )
}
