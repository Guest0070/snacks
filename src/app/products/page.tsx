import { Metadata } from "next"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { ProductCard } from "@/components/ui/ProductCard"
import { products } from "@/data/products"
import { categories } from "@/data/categories"
import Link from "next/link"

export const metadata: Metadata = {
  title: "All Products | Aakriti Snacks",
  description: "Explore our complete range of premium biscuits, cakes, namkeen, wafers, and rusks.",
}

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title="Our Premium Collection" 
            subtitle="Explore All Products"
          />
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link 
              href="/products"
              className="px-6 py-2 rounded-full bg-brand-primary text-white font-medium text-sm shadow-md"
            >
              All Products
            </Link>
            {categories.map(cat => (
              <Link 
                key={cat.id}
                href={`/products/${cat.slug}`}
                className="px-6 py-2 rounded-full bg-white text-text-secondary hover:bg-slate-100 font-medium text-sm shadow-sm border border-slate-200 transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
