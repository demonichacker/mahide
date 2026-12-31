"use client"

import { products } from "@/lib/data"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Suspense, useEffect, useRef, useState } from "react"
import { useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"

const DESKTOP_ITEMS_PER_PAGE = 5
const MOBILE_ITEMS_PER_PAGE = 6

const categories = [
  { id: "all", label: "All Items", comingSoon: false },
  { id: "t-shirts", label: "T-Shirts", comingSoon: false },
  { id: "polos", label: "Polos", comingSoon: false },
  { id: "long-sleeves", label: "Long Sleeves", comingSoon: false },
  { id: "shorts", label: "Shorts", comingSoon: false },
  { id: "hoodies", label: "Hoodies", comingSoon: true },
  { id: "pants", label: "Pants", comingSoon: true },
  { id: "accessories", label: "Accessories", comingSoon: false },
]

const colorStyleMap: Record<string, { bg: string; border?: string }> = {
  Green: { bg: "bg-emerald-700" },
  Red: { bg: "bg-red-700" },
  Black: { bg: "bg-black" },
  White: { bg: "bg-white", border: "border border-neutral-300" },
  "Black/Red": { bg: "bg-gradient-to-br from-black via-black to-red-700" },
  "Black/Sand": { bg: "bg-neutral-900" },
  "Black/Camo": { bg: "bg-neutral-800" },
  "Forest Green/Beige": { bg: "bg-emerald-900" },
}

function ProductCard({ product, index }: { product: any; index: number }) {
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors && product.colors.length > 0 ? product.colors[0] : ""
  )

  const currentImage =
    selectedColor && product.colorImages && product.colorImages[selectedColor]?.[0]
      ? product.colorImages[selectedColor][0]
      : product.image

  const isOutOfStock = product.availability === "out_of_stock"
  const isComingSoon = product.availability === "coming_soon"

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="flex flex-col items-center group cursor-pointer w-full"
    >
      {/* Product Image */}
      <Link href={`/shop/${product.id}`} className="w-full">
        <div
          className={`relative h-48 sm:h-64 md:h-72 lg:h-72 xl:h-80 w-full flex items-center justify-center mb-3 md:mb-5 transition-transform duration-500 ${
            isOutOfStock ? "" : "group-hover:scale-105"
          }`}
        >
          <img
            src={currentImage || "/placeholder.svg"}
            alt={product.name}
            className={`max-h-full max-w-full w-auto object-contain transition-all duration-300 ${
              isOutOfStock ? "opacity-55" : "opacity-100"
            }`}
            style={{
              filter: isOutOfStock
                ? "blur(6px) drop-shadow(0 8px 20px rgba(0, 0, 0, 0.12))"
                : "drop-shadow(0 8px 20px rgba(0, 0, 0, 0.12))",
            }}
          />
          {isOutOfStock && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="bg-black/85 backdrop-blur-md text-white text-[10px] md:text-xs font-black uppercase tracking-[0.15em] md:tracking-[0.2em] px-3 py-1.5 md:px-5 md:py-2.5 rounded-full shadow-lg border border-white/15">
                Out of Stock
              </span>
            </div>
          )}
          {isComingSoon && (
            <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-black text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-md">
              Coming Soon
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="text-center w-full space-y-1.5 md:space-y-2">
        <Link href={`/shop/${product.id}`}>
          <h3 className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider md:tracking-widest text-black group-hover:text-neutral-500 transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        {product.price ? (
          <p className="flex items-center justify-center gap-2 text-sm sm:text-base md:text-xl font-bold text-black">
            {product.compareAtPrice && (
              <span className="text-neutral-400 line-through decoration-red-500 decoration-2">
                {product.compareAtPrice}
              </span>
            )}
            <span>{product.price}</span>
          </p>
        ) : (
          <p className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-neutral-400">
            Price TBA
          </p>
        )}

        {/* Color Circles */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center justify-center gap-2 pt-1">
            {product.colors.map((color: string) => {
              const style = colorStyleMap[color] || { bg: "bg-neutral-400" }
              const isSelected = selectedColor === color

              return (
                <button
                  key={color}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    setSelectedColor(color)
                  }}
                  onMouseEnter={() => setSelectedColor(color)}
                  className={`w-4 h-4 rounded-full transition-all duration-200 ${style.bg} ${
                    style.border || ""
                  } ${
                    isSelected
                      ? "ring-2 ring-black ring-offset-2 scale-110"
                      : "hover:scale-110 opacity-70 hover:opacity-100"
                  }`}
                  title={`${color} option`}
                />
              )
            })}
            {product.colors.length > 1 && (
              <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider ml-1">
                {product.colors.length} colors
              </span>
            )}
          </div>
        )}

        {/* Status */}
        <div className="pt-0.5 md:pt-1">
          {isOutOfStock ? (
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-red-500">
              Out of Stock
            </span>
          ) : isComingSoon ? (
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-amber-500">
              Coming Soon
            </span>
          ) : (
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-emerald-600">
              In Stock
            </span>
          )}
        </div>

        {/* View Button */}
        <Link href={`/shop/${product.id}`}>
          <button className="mt-2 md:mt-3 text-[10px] md:text-xs uppercase font-bold tracking-widest text-black border border-black/30 px-4 py-1.5 md:px-6 md:py-2 hover:bg-black hover:text-white transition-all duration-300 group-hover:border-black">
            {isOutOfStock ? "Out of Stock" : "View Details"}
          </button>
        </Link>
      </div>
    </motion.div>
  )
}

function ShopContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get("category") || "all"
  const [selectedCategory, setSelectedCategory] = useState(
    categories.some((c) => c.id === initialCategory) ? initialCategory : "all"
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(DESKTOP_ITEMS_PER_PAGE)
  const productsSectionRef = useRef<HTMLElement | null>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const updateCount = () => {
      setItemsPerPage(mq.matches ? MOBILE_ITEMS_PER_PAGE : DESKTOP_ITEMS_PER_PAGE)
    }
    updateCount()
    mq.addEventListener("change", updateCount)
    return () => mq.removeEventListener("change", updateCount)
  }, [])

  useEffect(() => {
    const paramCat = searchParams.get("category")
    if (paramCat && categories.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat)
    } else if (!paramCat) {
      setSelectedCategory("all")
    }
    setCurrentPage(1)
  }, [searchParams])

  const activeProducts = products.filter((p) => p.availability !== "archived")

  const filteredProducts =
    selectedCategory === "all"
      ? activeProducts
      : activeProducts.filter((p) => p.category === selectedCategory)

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage
  )

  const goToPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, totalPages))
    if (nextPage === safePage) return
    setCurrentPage(nextPage)
    productsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId)
    setCurrentPage(1)
  }

  return (
    <div className="relative min-h-screen w-full bg-white">
      {/* Shop Header */}
      <section className="pt-24 pb-12 px-4 text-center border-b border-neutral-100">
        <motion.h1
          className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-black"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          SHOP
        </motion.h1>
        <motion.p
          className="text-base md:text-lg text-neutral-500 max-w-2xl mx-auto font-light tracking-wide mt-3 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Premium unisex streetwear. The full collection.
        </motion.p>

        {/* Categories Bar */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? "bg-black text-white shadow-md"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              <span>{cat.label}</span>
              {cat.comingSoon && (
                <span
                  className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                    selectedCategory === cat.id
                      ? "bg-white/20 text-white"
                      : "bg-black/10 text-neutral-600"
                  }`}
                >
                  Soon
                </span>
              )}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Products Grid */}
      <section
        ref={productsSectionRef}
        className="px-4 py-12 md:py-16 pb-28 scroll-mt-20"
        onTouchStart={(e) => {
          const touch = e.touches[0]
          touchStartRef.current = { x: touch.clientX, y: touch.clientY }
        }}
        onTouchEnd={(e) => {
          if (!touchStartRef.current || totalPages <= 1) return
          const touch = e.changedTouches[0]
          const dx = touch.clientX - touchStartRef.current.x
          const dy = touch.clientY - touchStartRef.current.y
          touchStartRef.current = null
          if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0 && safePage < totalPages) goToPage(safePage + 1)
            if (dx > 0 && safePage > 1) goToPage(safePage - 1)
          }
        }}
      >
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            /* Coming soon category message */
            <motion.div
              className="flex flex-col items-center justify-center text-center py-20 space-y-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="text-4xl">✨</span>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-wider text-black">
                {categories.find((c) => c.id === selectedCategory)?.label} Collection
              </h3>
              <p className="text-neutral-500 font-medium text-sm md:text-base max-w-md">
                This collection is currently in production and coming soon. Follow our Instagram for drop release alerts.
              </p>
              <button
                onClick={() => handleCategoryChange("all")}
                className="mt-4 px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-neutral-800 transition-colors"
              >
                View Available Products
              </button>
            </motion.div>
          ) : (
            <>
              {/* Products list: 2 per row on mobile, 5 on a row on desktop, 5 items per page */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedCategory}-${safePage}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-8"
                >
                  {paginatedProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* iPhone-style Page Dots & Next Page Bar */}
              {totalPages > 1 && (
                <div className="mt-14 flex flex-col items-center gap-3">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/90 backdrop-blur-xl border border-black/15 shadow-xl text-white">
                    <button
                      type="button"
                      onClick={() => goToPage(safePage - 1)}
                      disabled={safePage === 1}
                      aria-label="Previous page"
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* iOS Page Indicator Dots */}
                    <div className="flex items-center gap-2 px-2">
                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1
                        const isActive = pageNum === safePage
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            onClick={() => goToPage(pageNum)}
                            aria-label={`Page ${pageNum}`}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              isActive
                                ? "w-6 bg-white"
                                : "w-2 bg-white/35 hover:bg-white/65"
                            }`}
                          />
                        )
                      })}
                      <span className="text-[11px] tracking-[0.2em] text-white/40 pl-0.5 select-none">
                        ···
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => goToPage(safePage + 1)}
                      disabled={safePage === totalPages}
                      aria-label="Next page"
                      className="inline-flex items-center gap-1 h-8 px-3 rounded-full bg-white text-black text-[11px] font-black uppercase tracking-wider hover:bg-neutral-200 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                    Page {safePage} of {totalPages}
                    <span className="md:hidden"> · Swipe or tap dots</span>
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen w-full bg-white" />}>
      <ShopContent />
    </Suspense>
  )
}
