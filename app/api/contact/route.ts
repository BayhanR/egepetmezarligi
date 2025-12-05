import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)
const defaultTo = process.env.RESEND_TO || "info@egepetmezarligi.com"
const defaultFrom = process.env.RESEND_FROM || "EGE PET <onboarding@resend.dev>"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body || {}

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: "Tüm alanlar zorunlu." }, { status: 400 })
    }

    await resend.emails.send({
      from: defaultFrom,
      to: defaultTo.split(",").map((v) => v.trim()).filter(Boolean),
      replyTo: email,
      subject: `Yeni iletişim formu: ${name}`,
      text: `
İsim: ${name}
E-posta: ${email}
Telefon: ${phone}

Mesaj:
${message}
      `.trim(),
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Gönderim sırasında hata oluştu." }, { status: 500 })
  }
}

