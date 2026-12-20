import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import {
  getClientIP,
  checkRateLimit,
  validateRequest,
  isIPBlocked,
  type RateLimitKind,
} from "@/lib/security"

// public/ altındaki görseller, fontlar vb. — sayfa başına onlarca istek olur, sayılmaz
const STATIC_FILE = /\.(?:avif|webp|png|jpe?g|gif|svg|ico|bmp|mp4|webm|woff2?|ttf|otf|css|js|map|txt|xml|json|pdf)$/i

function isPrefetch(request: NextRequest) {
  const h = request.headers
  return (
    h.get("next-router-prefetch") === "1" ||
    h.get("purpose") === "prefetch" ||
    h.get("sec-purpose")?.includes("prefetch") === true
  )
}

function rateLimitKind(request: NextRequest): RateLimitKind | null {
  const { pathname } = request.nextUrl
  if (pathname.startsWith("/api")) {
    return request.method === "POST" && pathname.startsWith("/api/contact") ? "form" : "api"
  }
  if (STATIC_FILE.test(pathname) || isPrefetch(request)) return null
  return "page"
}

export function middleware(request: NextRequest) {
  const ip = getClientIP(request)

  // IP engelleme kontrolü (statik dosyalar dahil her istekte)
  if (isIPBlocked(ip)) {
    return new NextResponse("Forbidden", { status: 403 })
  }

  const validation = validateRequest(request)
  if (!validation.valid) {
    return new NextResponse("Forbidden", { status: 403 })
  }

  const kind = rateLimitKind(request)
  if (!kind) return NextResponse.next()

  const rateLimit = checkRateLimit(ip, kind)
  const rateHeaders = {
    "X-RateLimit-Limit": String(rateLimit.limit),
    "X-RateLimit-Remaining": String(rateLimit.remaining),
    "X-RateLimit-Reset": String(rateLimit.resetTime),
  }

  if (!rateLimit.allowed) {
    return new NextResponse("Too Many Requests", {
      status: 429,
      headers: {
        "Retry-After": String(Math.ceil((rateLimit.resetTime - Date.now()) / 1000)),
        ...rateHeaders,
      },
    })
  }

  const response = NextResponse.next()
  for (const [k, v] of Object.entries(rateHeaders)) response.headers.set(k, v)
  return response
}

export const config = {
  matcher: [
    /*
     * Şunlar hariç tüm yollar (Vercel'de gereksiz middleware çağrısı olmasın):
     * - _next/static, _next/image, _vercel (analytics)
     * - uzantılı dosyalar (public/ altındaki görseller, favicon, robots.txt vb.)
     */
    "/((?!_next/static|_next/image|_vercel|.*\\.[a-zA-Z0-9]+$).*)",
  ],
}
