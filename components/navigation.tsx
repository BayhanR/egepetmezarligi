"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Menu, X, Moon, Sun, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "./language-switcher"
import { useLanguage } from "@/lib/language-context"
import { useTheme } from "next-themes"

const PHONE_HREF = "tel:+905467353162"

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const { t } = useLanguage()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { label: t.nav.home, href: "/#hero" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.gallery, href: "/#gallery" },
    { label: t.nav.pricing, href: "/#pricing" },
    { label: t.nav.contact, href: "/#contact" },
  ]

  const themeToggle = mounted && (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="text-white/75 hover:text-white hover:bg-white/10"
      aria-label="Tema değiştir"
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )

  return (
    <motion.nav
      initial={shouldReduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="sticky top-0 left-0 right-0 z-50 bg-[rgba(25,23,22,0.92)] border-b border-white/10 backdrop-blur-md"
    >
      <div className="container mx-auto px-4 py-2.5">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <Image
              src="/favicon-toplogo.png"
              alt="Ege Pet Hayvan Mezarlığı logosu"
              width={150}
              height={60}
              priority
              className="h-9 w-auto md:h-10 object-contain"
            />
            <div className="text-left leading-none">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/60 block mb-1">Ege Pet</span>
              <span className="font-serif text-base sm:text-lg font-semibold text-white">Hayvan Mezarlığı</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-medium text-white/75 hover:text-white transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-white/70 after:transition-transform hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            {themeToggle}
            <LanguageSwitcher />
            <Button size="sm" className="ml-1 shadow-none max-xl:size-9 max-xl:px-0" asChild>
              <a href={PHONE_HREF} aria-label={t.nav.call}>
                <Phone className="h-4 w-4" />
                <span className="hidden xl:inline">{t.nav.call}</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Actions */}
          <div className="lg:hidden flex items-center gap-1">
            {themeToggle}
            <Button size="icon-sm" className="shadow-none" asChild>
              <a href={PHONE_HREF} aria-label={t.nav.call}>
                <Phone className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-white hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Gezinme menüsü"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="mt-3 mb-2 divide-y divide-white/10 border-y border-white/10">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-3 text-white/85 hover:text-white transition-colors font-medium"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="flex items-center justify-between gap-3 py-3">
                <LanguageSwitcher />
                <Button className="flex-1" asChild>
                  <a href={PHONE_HREF}>
                    <Phone className="h-4 w-4" />
                    {t.nav.call}
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  )
}
