"use client"

import * as React from "react"
import { products } from "@/data/products"
import { ProductCard } from "@/components/ui/ProductCard"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function Bestsellers() {
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4)

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <SectionHeading 
            title="Our Bestsellers" 
            subtitle="Loved Across India" 
            centered={false}
            className="mb-0 md:mb-0"
          />
          <Button asChild variant="outline" className="hidden md:flex">
            <Link href="/products">
              View Entire Collection <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
        
        <div className="mt-10 md:hidden flex justify-center">
          <Button asChild variant="outline" className="w-full">
            <Link href="/products">
              View Entire Collection <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
