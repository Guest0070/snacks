"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ShoppingCart } from "lucide-react"

import { Product } from "@/data/products"
import { Button } from "./Button"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/products/${product.categorySlug}/${product.slug}`} className="block relative aspect-[4/3] w-full bg-slate-50/50 overflow-hidden flex items-center justify-center p-6">
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-primary shadow-sm backdrop-blur-sm border border-slate-100">
            {product.category}
          </span>
        </div>
        
        {/* Bestseller Badge */}
        {product.isBestseller && (
          <div className="absolute top-4 right-4 z-10">
            <span className="inline-flex items-center rounded-full bg-brand-gold/90 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur-sm">
              Bestseller
            </span>
          </div>
        )}

        <motion.div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-110"
        >
          {/* We use standard img here because the original images are absolute URLs and we don't have Next.js image domains configured yet */}
          <img
            src={product.image}
            alt={product.name}
            className="max-h-full max-w-full object-contain drop-shadow-xl"
            loading="lazy"
          />
        </motion.div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
          <Button variant="gold" className="w-full shadow-lg" asChild>
            <span>
              View Details <ArrowRight className="ml-2 h-4 w-4" />
            </span>
          </Button>
        </div>
      </Link>

      <div className="flex flex-col flex-grow p-6">
        {product.subcategory && (
          <p className="text-sm font-medium text-brand-saffron mb-2 uppercase tracking-wider">{product.subcategory}</p>
        )}
        <h3 className="text-xl font-bold text-text-primary mb-2 line-clamp-2">
          <Link href={`/products/${product.categorySlug}/${product.slug}`} className="hover:text-brand-primary transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="text-text-secondary text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
          <Button variant="ghost" className="text-brand-primary hover:text-brand-primary hover:bg-red-50 -ml-4" asChild>
            <Link href="/contact">
              <ShoppingCart className="mr-2 h-4 w-4" /> Enquire
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
