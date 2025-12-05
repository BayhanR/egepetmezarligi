import { NextResponse } from "next/server"
import { Resend } from "resend"
import { sanitizeInput, getClientIP, logSecurityEvent } from "@/lib/security"

const resend = new Resend(process.env.RESEND_API_KEY)
const defaultTo = process.env.RESEND_TO || "info@egepetmezarligi.com"
const defaultFrom = process.env.RESEND_FROM || "EGE PET <onboarding@resend.dev>"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body || {}

    // Input sanitization
    const sanitizedName = sanitizeInput(name || '')
    const sanitizedEmail = sanitizeInput(email || '')
    const sanitizedPhone = sanitizeInput(phone || '')
    const sanitizedMessage = sanitizeInput(message || '')

    // Validation
    if (!sanitizedName || sanitizedName.length < 2 || sanitizedName.length > 100) {
      logSecurityEvent('invalid_input', {
        ip: getClientIP(request),
        field: 'name',
      })
      return NextResponse.json({ error: "İsim 2-100 karakter arasında olmalıdır." }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!sanitizedEmail || !emailRegex.test(sanitizedEmail)) {
      logSecurityEvent('invalid_input', {
        ip: getClientIP(request),
        field: 'email',
      })
      return NextResponse.json({ error: "Geçerli bir e-posta adresi giriniz." }, { status: 400 })
    }

    if (!sanitizedPhone || sanitizedPhone.length < 7 || sanitizedPhone.length > 30) {
      logSecurityEvent('invalid_input', {
        ip: getClientIP(request),
        field: 'phone',
      })
      return NextResponse.json({ error: "Telefon 7-30 karakter arasında olmalıdır." }, { status: 400 })
    }

    if (!sanitizedMessage || sanitizedMessage.length < 5 || sanitizedMessage.length > 2000) {
      logSecurityEvent('invalid_input', {
        ip: getClientIP(request),
        field: 'message',
      })
      return NextResponse.json({ error: "Mesaj 5-2000 karakter arasında olmalıdır." }, { status: 400 })
    }

    await resend.emails.send({
      from: defaultFrom,
      to: defaultTo.split(",").map((v) => v.trim()).filter(Boolean),
      replyTo: sanitizedEmail,
      subject: `Yeni iletişim formu: ${sanitizedName}`,
      text: `
İsim: ${sanitizedName}
E-posta: ${sanitizedEmail}
Telefon: ${sanitizedPhone}

Mesaj:
${sanitizedMessage}
      `.trim(),
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Gönderim sırasında hata oluştu." }, { status: 500 })
  }
}

