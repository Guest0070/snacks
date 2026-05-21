"use client"

import * as React from "react"
import { categories } from "@/data/categories"
import { CategoryCard } from "@/components/ui/CategoryCard"
import { SectionHeading } from "@/components/ui/SectionHeading"

export function CategoryShowcase() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Discover Our Range" 
          subtitle="Crafted for Every Craving" 
        />
        
        {/* Bento-style Grid for Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* First large card */}
          <div className="lg:col-span-2 lg:row-span-2">
            {categories[0] && (
              <CategoryCard {...categories[0]} index={0} />
            )}
          </div>
          
          {/* Second card */}
          <div className="lg:col-span-1 lg:row-span-1">
            {categories[1] && (
              <CategoryCard {...categories[1]} index={1} />
            )}
          </div>
          
          {/* Third card */}
          <div className="lg:col-span-1 lg:row-span-1">
            {categories[2] && (
              <CategoryCard {...categories[2]} index={2} />
            )}
          </div>
          
          {/* Fourth card */}
          <div className="lg:col-span-2 lg:row-span-1">
            {categories[3] && (
              <CategoryCard {...categories[3]} index={3} />
            )}
          </div>
          
          {/* Fifth card */}
          <div className="lg:col-span-1 lg:row-span-1">
            {categories[4] && (
              <CategoryCard {...categories[4]} index={4} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
