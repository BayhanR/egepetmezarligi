"use client"

import { motion, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, PhoneCall } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  const highlights = [
    {
      label: t.hero.highlights?.garden ?? "Doğal Anı Bahçesi",
      value: "2 dönüm",
      detail: t.hero.highlights?.gardenDetail ?? "Şehre kapalı, Kemalpaşa Dereköy'de yalnızca ailelere ayrılmış alan",
    },
    {
      label: t.hero.highlights?.ceremony ?? "Özel Veda ve Defin",
      value: t.hero.highlights?.ceremonyValue ?? "Kişisel Tören",
      detail: t.hero.highlights?.ceremonyDetail ?? "Her can dostumuz için özenle hazırlanan veda süreci",
    },
    {
      label: t.hero.highlights?.support ?? "7/24 Cenaze Nakil",
      value: "365 gün",
      detail: t.hero.highlights?.supportDetail ?? "Murat Yılmaz liderliğinde profesyonel ve saygılı ekip",
    },
  ]

  const fade = (delay: number) =>
    shouldReduceMotion
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="hero"
      className="relative min-h-[88svh] flex flex-col overflow-hidden section-dark -mt-[60px]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/hero-bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
        }}
        role="img"
        aria-label="Ege Pet Hayvan Mezarlığı - Kemalpaşa Huzur Bahçesi arka plan görseli"
      >
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-5 sm:px-6 pt-28 pb-12 md:pt-32 max-w-6xl text-center md:text-left">
          <motion.div
            {...fade(0.05)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 text-xs sm:text-sm font-medium mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>İzmir & Ege Bölgesi 7/24 Kesintisiz Hizmet</span>
          </motion.div>

          <motion.h1
            {...fade(0.15)}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 max-w-3xl leading-[1.08] tracking-tight mx-auto md:mx-0 text-balance"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            {...fade(0.25)}
            className="text-base sm:text-lg md:text-xl text-white/80 mb-9 max-w-2xl mx-auto md:mx-0 leading-relaxed text-pretty"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            {...fade(0.35)}
            className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start items-stretch sm:items-center"
          >
            <Button size="lg" className="px-8" asChild>
              <a href="#services">
                {t.hero.servicesBtn}
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 text-white border-white/35 bg-white/5 hover:bg-white/15 hover:text-white hover:border-white/60 backdrop-blur-sm shadow-none"
              asChild
            >
              <a href="tel:+905467353162">
                <PhoneCall className="h-4 w-4" />
                {t.hero.contactBtn}
              </a>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Highlights strip */}
      <motion.div {...fade(0.5)} className="relative z-10 border-t border-white/10 bg-black/25 backdrop-blur-md">
        <dl className="container mx-auto max-w-6xl px-2 sm:px-6 grid grid-cols-3 divide-x divide-white/10">
          {highlights.map((item) => (
            <div key={item.label} className="px-3 sm:px-6 py-4 sm:py-5 text-center md:text-left">
              <dt className="text-[10px] sm:text-xs uppercase tracking-[0.16em] text-white/55 font-semibold mb-1">
                {item.label}
              </dt>
              <dd className="font-serif text-lg sm:text-2xl font-semibold text-white leading-tight">{item.value}</dd>
              <dd className="hidden md:block text-white/60 text-sm mt-1 leading-snug">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  )
}
