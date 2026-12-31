"use client"

import { products, Product } from "@/lib/data"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"
import { Archive, ArrowRight } from "lucide-react"

function ArchiveCard({ product, index }: { product: Product; index: number }) {
  const gallery = product.images && product.images.length > 0 ? product.images : [product.image]
  const [viewIndex, setViewIndex] = useState(0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col items-center group w-full md:w-80"
    >
      <div className="relative h-52 sm:h-72 md:h-96 w-full rounded-2xl bg-white p-3 sm:p-6 flex items-center justify-center mb-4 overflow-hidden">
        <Link href={`/shop/${product.id}`} className="h-full w-full flex items-center justify-center">
          <img
            src={gallery[viewIndex] || product.image}
            alt={product.name}
            className="max-h-full max-w-full w-auto object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Unreleased Badge */}
        <span className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-black text-white text-[8px] sm:text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
          Unreleased
        </span>

        {/* Front / Back View Switcher */}
        {gallery.length > 1 && (
          <div className="absolute bottom-2.5 right-2.5 sm:bottom-4 sm:right-4 flex items-center gap-1 bg-black/85 backdrop-blur-md p-1 rounded-full">
            {gallery.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  setViewIndex(idx)
                }}
                className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider transition-colors ${
                  viewIndex === idx ? "bg-white text-black" : "text-white/70 hover:text-white"
                }`}
              >
                {idx === 0 ? "Front" : idx === 1 ? "Back" : `V${idx + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="text-center w-full space-y-1.5">
        <Link href={`/shop/${product.id}`}>
          <h3 className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-wider text-white group-hover:text-neutral-300 transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>
        <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-neutral-400">
          {product.archiveNote || "Unreleased Sample · Vaulted"}
        </p>
        <div className="pt-1">
          <Link href={`/shop/${product.id}`}>
            <button className="mt-1 text-[10px] md:text-xs uppercase font-bold tracking-widest text-white border border-white/25 px-4 py-1.5 md:px-6 md:py-2 hover:bg-white hover:text-black transition-all duration-300">
              Inspect Piece
            </button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function ArchivePage() {
  const archivedProducts = products.filter((p) => p.availability === "archived")

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-white">
      {/* Header */}
      <section className="pt-24 pb-12 px-4 text-center border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-300 mb-6"
        >
          <Archive className="w-3.5 h-3.5" />
          <span>Mahide Vault · Unreleased Drops</span>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          ARCHIVE
        </motion.h1>

        <motion.p
          className="text-sm sm:text-base md:text-lg text-neutral-400 max-w-xl mx-auto font-light tracking-wide mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Samples and silhouettes originally slated for release that never dropped. Preserved in the MAHIDE archive.
        </motion.p>
      </section>

      {/* Archived Pieces */}
      <section className="px-4 py-16 pb-28">
        <div className="max-w-6xl mx-auto">
          {archivedProducts.length === 0 ? (
            <div className="text-center py-20 space-y-4">
              <p className="text-neutral-400 text-sm uppercase tracking-widest">
                No archived pieces at the moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:flex md:flex-wrap md:justify-center md:gap-14">
              {archivedProducts.map((product, index) => (
                <ArchiveCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}

          <div className="mt-16 flex justify-center">
            <Link href="/shop">
              <button className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black text-xs sm:text-sm font-black uppercase tracking-[0.2em] hover:bg-neutral-200 transition-colors">
                <span>Back to Shop</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
