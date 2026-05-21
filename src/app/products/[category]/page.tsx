import { Metadata } from "next"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { ProductCard } from "@/components/ui/ProductCard"
import { products } from "@/data/products"
import { categories } from "@/data/categories"
import Link from "next/link"

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const categorySlug = resolvedParams.category
  const category = categories.find(c => c.slug === categorySlug)
  
  if (!category) return { title: "Category Not Found" }
  
  return {
    title: `${category.name} | Aakriti Snacks`,
    description: category.description,
  }
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params
  const categorySlug = resolvedParams.category
  const category = categories.find(c => c.slug === categorySlug)
  
  if (!category) {
    notFound()
  }

  const categoryProducts = products.filter(p => p.categorySlug === categorySlug)

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading 
            title={category.name} 
            subtitle="Category"
          />
          <p className="text-center text-text-secondary max-w-2xl mx-auto mb-12 -mt-6">
            {category.description}
          </p>
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link 
              href="/products"
              className="px-6 py-2 rounded-full bg-white text-text-secondary hover:bg-slate-100 font-medium text-sm shadow-sm border border-slate-200 transition-colors"
            >
              All Products
            </Link>
            {categories.map(cat => (
              <Link 
                key={cat.id}
                href={`/products/${cat.slug}`}
                className={`px-6 py-2 rounded-full font-medium text-sm transition-colors shadow-sm border ${
                  cat.slug === categorySlug 
                    ? "bg-brand-primary text-white border-brand-primary shadow-md" 
                    : "bg-white text-text-secondary hover:bg-slate-100 border-slate-200"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {categoryProducts.length > 0 ? (
              categoryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-text-secondary">
                No products found in this category.
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
