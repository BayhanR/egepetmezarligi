"use client"

import { motion, useReducedMotion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, PhoneCall } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function PricingSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })
  const shouldReduceMotion = useReducedMotion()
  const { t } = useLanguage()

  const packages = [
    {
      name: t.pricing.basic.name,
      description: t.pricing.basic.description,
      features: t.pricing.basic.features,
      isPopular: false,
    },
    {
      name: t.pricing.special.name,
      description: t.pricing.special.description,
      features: t.pricing.special.features,
      isPopular: true,
    },
    {
      name: t.pricing.premium.name,
      description: t.pricing.premium.description,
      features: t.pricing.premium.features,
      isPopular: false,
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : {
          opacity: 0,
          y: 16,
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
    <section id="pricing" ref={ref} className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted/30 dark:bg-transparent relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : shouldReduceMotion ? { opacity: 1 } : {}}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <span className="inline-block px-3.5 py-1 rounded-full bg-[rgba(168,50,72,0.08)] text-(--brand-primary) text-xs font-semibold tracking-[0.16em] uppercase mb-3">
            Hizmet Paketleri
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground mb-3 sm:mb-4 px-2">
            {t.pricing.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto px-4">
            {t.pricing.subtitle}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : shouldReduceMotion ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-2 sm:px-4 items-stretch"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -4, transition: { duration: 0.2 } }}
              className="flex"
            >
              <Card
                className={`relative w-full flex flex-col justify-between rounded-2xl transition-shadow duration-300 bg-card overflow-visible gap-0 py-0 ${
                  pkg.isPopular
                    ? "border-2 border-(--brand-primary) shadow-[0_20px_50px_rgba(168,50,72,0.14)] lg:-my-3"
                    : "border border-border shadow-none hover:shadow-[var(--shadow-md)]"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-(--brand-primary) text-white text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-1.5 uppercase tracking-wide">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t.pricing.popular}
                  </div>
                )}

                <CardHeader className="text-left pb-5 pt-8 px-6 sm:px-7 border-b border-border/60">
                  <CardTitle className="font-serif text-2xl sm:text-3xl mb-2 text-foreground">
                    {pkg.name}
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {pkg.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-5 sm:px-7 py-6 sm:py-7 flex-1 flex flex-col justify-between">
                  <div className="mb-6 sm:mb-8 flex-1">
                    <p className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-4">
                      Pakete Dahil Olanlar:
                    </p>
                    <ul className="space-y-3">
                      {pkg.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-[rgba(168,50,72,0.1)] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-(--brand-primary)" />
                          </div>
                          <span className="text-sm sm:text-base text-foreground/85 leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    size="lg"
                    variant={pkg.isPopular ? "default" : "outline"}
                    className="w-full text-base shadow-none"
                    asChild
                  >
                    <a href="tel:+905467353162">
                      <PhoneCall className="w-4 h-4" />
                      <span>{t.pricing.callBtn}</span>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
