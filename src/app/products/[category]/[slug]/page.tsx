import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, ShieldCheck, Box, ShoppingCart } from "lucide-react"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/Button"
import { ProductCard } from "@/components/ui/ProductCard"
import { products } from "@/data/products"
import { categories } from "@/data/categories"

interface ProductPageProps {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params
  const { category, slug } = resolvedParams
  const product = products.find(p => p.slug === slug && p.categorySlug === category)
  
  if (!product) return { title: "Product Not Found" }
  
  return {
    title: `${product.name} | Aakriti Snacks`,
    description: product.description,
  }
}

export async function generateStaticParams() {
  return products.map((product) => ({
    category: product.categorySlug,
    slug: product.slug,
  }))
}

export default async function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = await params
  const { category: categorySlug, slug } = resolvedParams
  const product = products.find(p => p.slug === slug && p.categorySlug === categorySlug)
  
  if (!product) {
    notFound()
  }

  const categoryData = categories.find(c => c.slug === categorySlug)
  
  // Find related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.categorySlug === categorySlug && p.id !== product.id)
    .slice(0, 4)

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50 pt-24 pb-24">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200 py-4">
          <div className="container mx-auto px-4 md:px-6">
            <Link 
              href={`/products/${categorySlug}`}
              className="inline-flex items-center text-sm font-medium text-text-secondary hover:text-brand-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to {categoryData?.name || "Products"}
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Product Image Gallery / Packaging Showcase */}
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 md:p-16 flex items-center justify-center border border-slate-100 shadow-sm aspect-square sticky top-32">
                
                {/* Decorative background circle */}
                <div className={`absolute w-3/4 h-3/4 rounded-full blur-[100px] opacity-20 bg-gradient-to-tr ${categoryData?.gradient || 'from-slate-200 to-slate-300'} -z-10`} />
                
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Product Information */}
            <div className="flex flex-col pt-4 lg:pt-8">
              {product.subcategory && (
                <span className="text-brand-saffron font-bold tracking-widest uppercase text-sm mb-3">
                  {product.subcategory}
                </span>
              )}
              
              <h1 className="text-4xl md:text-5xl font-serif font-bold text-text-primary mb-6">
                {product.name}
              </h1>
              
              <p className="text-lg text-text-secondary mb-10 leading-relaxed">
                {product.description} 
                Every bite of {product.name} is crafted to deliver the authentic Aakriti experience, balancing premium ingredients with our signature flavor profile.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12 pb-12 border-b border-slate-200">
                <Button size="lg" className="text-lg w-full sm:w-auto shadow-md">
                  <ShoppingCart className="mr-2 w-5 h-5" /> Enquire Now
                </Button>
                <Button variant="outline" size="lg" className="text-lg w-full sm:w-auto" asChild>
                  <Link href="/become-distributor">
                    <Box className="mr-2 w-5 h-5" /> Bulk Order / Distributor
                  </Link>
                </Button>
              </div>

              {/* Specs & Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                
                {/* Nutritional Placeholder */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center">
                    <ShieldCheck className="w-5 h-5 text-brand-primary mr-2" />
                    Nutritional Highlights
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex justify-between text-sm">
                      <span className="text-text-secondary">Energy</span>
                      <span className="font-medium text-text-primary">450 kcal</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-text-secondary">Protein</span>
                      <span className="font-medium text-text-primary">8g</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-text-secondary">Trans Fat</span>
                      <span className="font-medium text-brand-primary">0g</span>
                    </li>
                    <li className="flex justify-between text-sm">
                      <span className="text-text-secondary">Added Preservatives</span>
                      <span className="font-medium text-brand-primary">None</span>
                    </li>
                  </ul>
                  <p className="text-xs text-slate-400 mt-4 italic">* Approximate values per 100g. Refer to physical packaging for exact details.</p>
                </div>

                {/* Packaging Sizes */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center">
                    <Box className="w-5 h-5 text-brand-gold mr-2" />
                    Available SKUs
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-text-primary">₹5 Pack</span>
                    <span className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-text-primary">₹10 Pack</span>
                    <span className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-text-primary">Family Pack</span>
                  </div>
                  <div className="mt-6">
                    <h4 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Shelf Life</h4>
                    <p className="text-sm font-medium text-text-primary">6 Months from manufacturing</p>
                  </div>
                </div>

              </div>
              
              {/* Trust markers */}
              <div className="flex items-center space-x-6 text-sm font-medium text-text-secondary">
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> 100% Vegetarian
                </div>
                <div className="flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mr-2" /> FSSAI Certified
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="container mx-auto px-4 md:px-6 pt-24 border-t border-slate-200 mt-12">
            <h2 className="text-3xl font-serif font-bold text-text-primary mb-12 text-center">
              More from <span className="text-brand-primary">{categoryData?.name}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
