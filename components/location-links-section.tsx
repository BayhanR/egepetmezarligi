"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { locations } from "@/lib/locations"
import { MapPin, ArrowRight, Truck } from "lucide-react"

export function LocationLinksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const shouldReduceMotion = useReducedMotion()

  const featuredLocations = locations.slice(0, 10)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: shouldReduceMotion ? 0 : 0.05,
      },
    },
  }

  const cardVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : {
          opacity: 0,
          y: 8,
        },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section ref={ref} className="py-16 md:py-24 bg-muted/40 dark:bg-transparent">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : shouldReduceMotion ? { opacity: 1 } : {}}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="text-center mb-8 sm:mb-12"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[rgba(168,50,72,0.08)] text-(--brand-primary) text-xs font-semibold tracking-[0.16em] uppercase mb-3">
            Hizmet Ağımız
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-3 sm:mb-4 px-2">
            Hizmet Verdiğimiz Bölgeler
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto px-4">
            İzmir ve yakın ilçelerinde 7/24 acil cenaze nakil ve Kemalpaşa Huzur Bahçesi'nde ebedi defin hizmeti sunuyoruz.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : shouldReduceMotion ? "visible" : "hidden"}
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 max-w-5xl mx-auto"
        >
          {featuredLocations.map((location) => (
            <motion.div key={location.slug} variants={cardVariants}>
              <Link
                href={`/${location.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-card pl-3 pr-4 py-2 text-sm transition-colors hover:border-(--brand-primary) hover:bg-[rgba(168,50,72,0.05)]"
              >
                <MapPin className="w-4 h-4 text-(--brand-primary)" aria-hidden="true" />
                <span className="font-semibold text-foreground">{location.name}</span>
                <span className="text-xs text-muted-foreground">{location.duration}</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Distant regions banner */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : shouldReduceMotion ? { opacity: 1 } : {}}
          transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.35 }}
          className="mt-8 sm:mt-10 max-w-4xl mx-auto p-4 sm:p-5 rounded-2xl border border-border bg-card flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[rgba(168,50,72,0.1)] flex items-center justify-center text-(--brand-primary) flex-shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif font-bold text-foreground text-sm sm:text-base">
                Muğla, Aydın, Balıkesir, Denizli veya Uşak'tan mı ulaşıyorsunuz?
              </p>
              <p className="text-xs text-muted-foreground">
                100 km ve üzeri mesafeler için randevulu geniş bölge ve şehirlerarası transfer hizmetimiz mevcuttur.
              </p>
            </div>
          </div>
          <Link
            href="/genis-bolge-hizmeti"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-(--brand-primary) hover:text-(--brand-primary-hover) whitespace-nowrap"
          >
            Detayları İnceleyin <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
