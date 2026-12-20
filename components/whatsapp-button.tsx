"use client"

import { motion } from "framer-motion"
import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <div>
        <Button size="lg" className="rounded-full w-16 h-16 bg-[#25D366] hover:bg-[#20BA5A] shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-105" asChild>
          <a
            href="https://wa.me/905467353162"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp ile 7/24 iletişime geçin"
          >
            <MessageCircle className="w-8 h-8 text-white" />
          </a>
        </Button>
      </div>
    </motion.div>
  )
}
