import React from "react"
import { motion } from "framer-motion"
import { TESTIMONIALS } from "../data/editorData"
import { Quote, CheckCircle2, MessageSquare } from "lucide-react"
import { GlassGlowCard } from "./motion/GlassGlowCard"

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      
      {/* Header with Thin Montserrat typography */}
      <motion.div 
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/50 pb-8"
      >
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Quote className="w-4 h-4 text-[#9A7562]" />
            <span className="font-medium text-base sm:text-lg text-[#4A3528]">
              Verified Production Delivery & Endorsements
            </span>
          </div>
          <h2 className="font-normal text-4xl sm:text-6xl text-[#241812] tracking-tight">
            Client Reviews
          </h2>
          <p className="text-[#38271E] text-base sm:text-lg mt-2 max-w-2xl font-normal leading-relaxed">
            Direct feedback and delivery confirmations from clients, creators, and agency leads across Discord and Telegram on turnaround velocity, kinetic typography, and motion design impact.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-sans text-[#241812] font-semibold liquid-glass-pill px-4 py-2 rounded-full">
          <CheckCircle2 className="w-4 h-4 text-[#9A7562]" />
          <span>VERIFIED FEEDBACK</span>
        </div>
      </motion.div>

      {/* Testimonials Cards Grid in Liquid Glass */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TESTIMONIALS.map((test, idx) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <GlassGlowCard
              glowColor="rgba(154, 117, 98, 0.2)"
              className="h-full rounded-3xl liquid-glass-card p-5 flex flex-col justify-between space-y-5 hover:-translate-y-1 transition-all duration-300 shadow-xl group"
            >
              <div className="relative z-10 space-y-3.5">
                
                {/* Actual Client Screenshot from Carrd Portfolio */}
                {test.screenshotUrl && (
                  <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/60 bg-white/40 shadow-inner">
                    <img
                      src={test.screenshotUrl}
                      alt={`${test.author} review`}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5 liquid-glass-pill px-2.5 py-1 rounded-full text-xs font-sans text-[#241812] flex items-center gap-1 font-semibold">
                      <MessageSquare className="w-3 h-3 text-[#9A7562]" />
                      <span>{test.platform || "VERIFIED"}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs font-sans text-[#4A3528]">
                  <span className="text-[#9A7562] font-semibold uppercase">{test.company}</span>
                  <span className="font-normal">{test.year}</span>
                </div>

                {/* Quote in Clean Montserrat */}
                <p className="font-normal italic text-base text-[#241812] leading-relaxed line-clamp-3">
                  &ldquo;{test.quote}&rdquo;
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/50 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm text-[#241812]">{test.author}</div>
                  <div className="text-xs font-light text-[#6D5548] mt-0.5">{test.role}</div>
                </div>

                <div className="w-8 h-8 rounded-full liquid-glass-pill flex items-center justify-center text-xs font-sans text-[#9A7562] font-bold">
                  ✓
                </div>
              </div>
            </GlassGlowCard>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
