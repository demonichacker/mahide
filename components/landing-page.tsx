"use client"

import { motion } from "framer-motion"
import { BackgroundSlideshow } from "./background-slideshow"
import { BackgroundAudio } from "./background-audio"
import { products } from "@/lib/data"
import Link from "next/link"
import { ArrowRight, ArrowDown, Sparkles, Archive } from "lucide-react"

export function LandingPage() {
  const newArrivalIds = ["bloodline-short", "bloodline-beanie", "mahide-swag-tee"]
  const newArrivalProducts = newArrivalIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is (typeof products)[number] => Boolean(product))
  const comingSoonProducts = products.filter((p) => p.availability === "coming_soon")
  const archivedProducts = products.filter((p) => p.availability === "archived")

  return (
    <div className="relative w-full">
      {/* Background Slideshow (behind fixed hero) */}
      <BackgroundSlideshow />

      {/* Background Audio */}
      <BackgroundAudio />

      {/* 1. Full-Screen Editorial Hero */}
      <section className="relative min-h-screen -mt-16 pt-24 pb-12 px-4 flex flex-col justify-between items-center overflow-hidden">
        {/* Top Editorial Tag */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-20 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-white/90"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>New Year 2027 · New Drop Live</span>
        </motion.div>

        {/* Center Brand Statement & CTAs */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center max-w-3xl mx-auto gap-8 sm:gap-10 my-auto py-8">
          <motion.div
            className="space-y-4 sm:space-y-5"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
          >
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.35em] text-white/65">
              Republic of Mahide
            </p>
            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white leading-none">
              MAHIDE
            </h1>
            <p className="text-xs sm:text-sm md:text-base font-medium tracking-[0.26em] text-white/80 uppercase">
              Modern Fashion. Timeless Confidence.
            </p>
            <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto leading-relaxed font-light pt-1">
              Heavyweight essentials, statement graphics, and limited-run silhouettes crafted in small drops.
            </p>
          </motion.div>

          {/* Hero CTAs */}
          <motion.div
            className="w-full max-w-md flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6 }}
          >
            <Link href="/shop" className="w-full">
              <motion.button
                className="relative w-full h-14 sm:h-16 md:h-[72px] rounded-full bg-white/15 backdrop-blur-md border border-white/30 hover:border-white/70 hover:bg-white/20 transition-all duration-300 flex items-center justify-between px-6 md:px-8 group shadow-2xl"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-sm sm:text-base md:text-lg font-black tracking-[0.2em] text-white uppercase">
                  Shop New Drop
                </span>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0 ml-4 group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-5 h-5 text-black" strokeWidth={2.75} />
                </div>
              </motion.button>
            </Link>

            <a
              href="#featured-drops"
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/70 hover:text-white transition-colors py-1"
            >
              <span>Preview The Collection</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </a>
          </motion.div>
        </div>

        {/* Bottom Editorial Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="relative z-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10px] font-bold uppercase tracking-[0.24em] text-white/50"
        >
          <span>Essential Long Sleeves</span>
          <span>•</span>
          <span>Swagalomo</span>
          <span>•</span>
          <span>Bloodline</span>
        </motion.div>

        {/* Gradient Overlay for Contrast */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.75) 100%)",
          }}
        />
      </section>

      {/* 2. Now Available — In-Stock Drop */}
      <section id="featured-drops" className="relative z-20 bg-white text-black py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 pb-6 mb-10 sm:mb-14">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-600 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                In Stock · Ready to Ship
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-black hover:text-neutral-500 transition-colors"
            >
              <span>Shop All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:flex md:flex-wrap md:justify-center md:gap-10">
            {newArrivalProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group w-full md:w-64 lg:w-72"
              >
                <Link href={`/shop/${product.id}`} className="block">
                  <div className="relative h-48 sm:h-64 md:h-80 w-full flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-105">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full max-w-full w-auto object-contain"
                      style={{
                        filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1))",
                      }}
                    />
                  </div>
                  <div className="text-center space-y-1">
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-black group-hover:text-neutral-500 transition-colors leading-snug">
                      {product.name}
                    </h3>
                    <p className="flex items-center justify-center gap-2 text-sm sm:text-base font-extrabold text-black">
                      {product.compareAtPrice && (
                        <span className="font-bold text-neutral-400 line-through decoration-red-500 decoration-2">
                          {product.compareAtPrice}
                        </span>
                      )}
                      <span>{product.price}</span>
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600">
                      In Stock · 2027 Edition
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Upcoming Drops — Coming Soon Preview */}
      {comingSoonProducts.length > 0 && (
        <section className="relative z-20 bg-neutral-950 text-white py-16 sm:py-24 px-4 sm:px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6 mb-10 sm:mb-14">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Next Wave · Bloodline
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase">
                  Coming Soon
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-xs font-light">
                Preview upcoming pieces ahead of drop day. Tap any piece to inspect every angle.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:flex md:flex-wrap md:justify-center md:gap-10">
              {comingSoonProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group w-full md:w-72"
                >
                  <Link href={`/shop/${product.id}`} className="block">
                    <div className="relative h-48 sm:h-64 md:h-80 w-full rounded-2xl bg-white p-3 sm:p-5 flex items-center justify-center mb-4 overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full w-auto object-contain"
                      />
                      <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 bg-black text-white text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                        Soon
                      </span>
                    </div>
                    <div className="text-center space-y-1">
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white group-hover:text-neutral-300 transition-colors leading-snug">
                        {product.name}
                      </h3>
                      {product.price && (
                        <p className="text-sm sm:text-base font-extrabold text-white">
                          {product.price}
                        </p>
                      )}
                      <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-amber-400">
                        Coming Soon
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. The Archive — Unreleased Vault */}
      {archivedProducts.length > 0 && (
        <section className="relative z-20 bg-black text-white py-16 sm:py-24 px-4 sm:px-6 border-t border-white/10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6 mb-10 sm:mb-14">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400 mb-2">
                  <Archive className="w-3.5 h-3.5" />
                  Vaulted Drops · Never Released
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter uppercase">
                  The Archive
                </h2>
              </div>
              <Link
                href="/archive"
                className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white hover:text-neutral-400 transition-colors"
              >
                <span>Open Archive</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:flex md:flex-wrap md:justify-center md:gap-10">
              {archivedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group w-full md:w-72"
                >
                  <Link href={`/shop/${product.id}`} className="block">
                    <div className="relative h-48 sm:h-64 md:h-80 w-full rounded-2xl bg-white p-3 sm:p-5 flex items-center justify-center mb-4 overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full w-auto object-contain"
                      />
                      <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 bg-black text-white text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                        Archived
                      </span>
                    </div>
                    <div className="text-center space-y-1">
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white group-hover:text-neutral-300 transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-400">
                        Unreleased Sample
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 sm:mt-16 flex flex-wrap justify-center gap-4">
              <Link href="/archive">
                <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/30 text-white text-xs sm:text-sm font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-colors">
                  <span>Enter Archive</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/shop">
                <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs sm:text-sm font-black uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors">
                  <span>View Full Shop</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
