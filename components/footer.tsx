"use client"

import Image from "next/image"
import Link from "next/link"
import { Phone, MessageCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { locations } from "@/lib/locations"
import { Button } from "@/components/ui/button"

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  const navLinks = [
    { label: t.nav.home, href: "/#hero" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.gallery, href: "/#gallery" },
    { label: t.nav.pricing, href: "/#pricing" },
    { label: t.nav.contact, href: "/#contact" },
  ]

  return (
    <footer className="relative bg-[#191716] text-white">
      {/* CTA band */}
      <div className="container mx-auto px-4 sm:px-6">
        <div className="relative -translate-y-1/2 mx-auto max-w-5xl rounded-2xl bg-[#a83248] px-6 py-7 sm:px-10 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left shadow-[0_20px_50px_rgba(25,23,22,0.25)]">
          <div>
            <p className="font-serif text-2xl sm:text-3xl font-semibold">{t.footer.ctaTitle}</p>
            <p className="mt-1.5 text-white/85 text-sm sm:text-base max-w-xl">{t.footer.ctaText}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Button size="lg" className="bg-white text-[#191716] hover:bg-white/90 shadow-none" asChild>
              <a href="tel:+905467353162">
                <Phone className="h-4 w-4" />
                {t.footer.ctaCall}
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white/50 hover:bg-white/10 hover:text-white hover:border-white shadow-none"
              asChild
            >
              <a href="https://wa.me/905467353162" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 -mt-6 pb-8">
        <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/favicon-toplogo.png"
                alt="Ege Pet Hayvan Mezarlığı logosu"
                width={200}
                height={80}
                className="h-11 w-auto object-contain"
              />
              <span className="leading-none">
                <span className="text-[10px] uppercase tracking-[0.28em] text-white/55 block mb-1">Ege Pet</span>
                <span className="font-serif text-xl font-semibold">Hayvan Mezarlığı</span>
              </span>
            </Link>
            <p className="mt-4 text-white/65 italic font-serif max-w-sm">“{t.footer.quote}”</p>
            <div className="mt-5 space-y-1 text-sm text-white/65">
              <p>Dereköy, Kemalpaşa, İzmir</p>
              <a href="tel:+905467353162" className="block hover:text-white transition-colors">
                +90 546 735 31 62
              </a>
            </div>
          </div>

          <nav aria-label="Alt menü">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold mb-4">Menü</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Hizmet Verilen Bölgeler (SEO) */}
        <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-white/10">
          <p className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold mb-4">
            Hizmet Verdiğimiz Öncelikli Bölgeler (İzmir & Yakın İlçeler)
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {locations.map((location) => (
              <li key={location.slug}>
                <Link href={`/${location.slug}`} className="text-white/55 hover:text-white transition-colors">
                  {location.name} Pet Mezarlığı
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/genis-bolge-hizmeti"
            className="inline-block mt-5 text-sm font-semibold text-[#e8a0ab] hover:text-white transition-colors"
          >
            Muğla, Aydın, Balıkesir, Denizli, Uşak (Geniş Bölge Hizmeti) →
          </Link>
        </div>

        <div className="max-w-5xl mx-auto mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/50">
          <p>
            © {year} Ege Pet Hayvan Mezarlığı. {t.footer.rights}
          </p>
          <div className="flex items-center gap-2">
            <span>{t.footer.developedBy}</span>
            <a
              href="https://bayhan.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:opacity-85 transition-opacity"
            >
              <Image src="/bayhan.tech.png" alt="BayhanTech Logo" width={100} height={24} className="h-5 w-auto object-contain" />
              <span className="text-[#e8a0ab] font-semibold">bayhan.tech</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
