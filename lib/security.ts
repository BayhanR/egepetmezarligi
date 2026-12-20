/**
 * Güvenlik Utility Fonksiyonları
 * Rate limiting, input sanitization, ve güvenlik loglama
 */

// Rate limiting için IP bazlı kayıt
const rateLimitMap = new Map<
  string,
  { count: number; resetTime: number }
>();

// Engellenmiş IP listesi
const BLOCKED_IPS = [
  '47.90.254.34', // Saldırgan IP
  // Buraya ek IP'ler eklenebilir
];

// Rate limit ayarları — her tür için ayrı sayaç tutulur.
// Not: Vercel'de sayaçlar sunucu örneğinin belleğindedir; kötüye kullanıma karşı
// ilk savunma hattıdır, kesin global sınır için Vercel Firewall kuralı gerekir.
export type RateLimitKind = 'page' | 'api' | 'form';

export const RATE_LIMITS: Record<RateLimitKind, { windowMs: number; max: number }> = {
  page: { windowMs: 60_000, max: 120 }, // sayfa gezinmesi: dakikada 120
  api: { windowMs: 60_000, max: 30 }, // okuma API'leri: dakikada 30
  form: { windowMs: 10 * 60_000, max: 5 }, // form gönderimi: 10 dakikada 5
};

/**
 * IP adresini request'ten çıkarır
 */
export function getClientIP(request: Request | { headers: Headers }): string {
  const headers = request.headers;

  // Vercel bu başlıkları kendisi yazar ve istemciden gelen değerlerin üzerine
  // yazar; bu yüzden sahte IP ile sınır atlatılamaz.
  const vercelIP = headers.get('x-vercel-forwarded-for');
  if (vercelIP) return vercelIP.split(',')[0].trim();

  const realIP = headers.get('x-real-ip');
  if (realIP) return realIP.trim();

  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) return forwardedFor.split(',')[0].trim();

  return 'unknown';
}

/**
 * Rate limiting kontrolü
 */
export function checkRateLimit(
  ip: string,
  kind: RateLimitKind = 'page'
): { allowed: boolean; remaining: number; resetTime: number; limit: number } {
  const now = Date.now();
  const { windowMs, max: maxRequests } = RATE_LIMITS[kind];
  const key = `${kind}:${ip}`;
  const record = rateLimitMap.get(key);

  // Süresi dolmuş kayıtları temizle (memory leak önleme)
  if (rateLimitMap.size > 10000) {
    for (const [k, value] of rateLimitMap.entries()) {
      if (value.resetTime < now) {
        rateLimitMap.delete(k);
      }
    }
  }

  if (!record || now > record.resetTime) {
    rateLimitMap.set(key, {
      count: 1,
      resetTime: now + windowMs,
    });
    return {
      allowed: true,
      remaining: maxRequests - 1,
      resetTime: now + windowMs,
      limit: maxRequests,
    };
  }

  if (record.count >= maxRequests) {
    logSecurityEvent('rate_limit_exceeded', {
      ip,
      count: record.count,
      kind,
    });
    return {
      allowed: false,
      remaining: 0,
      resetTime: record.resetTime,
      limit: maxRequests,
    };
  }

  record.count++;
  return {
    allowed: true,
    remaining: maxRequests - record.count,
    resetTime: record.resetTime,
    limit: maxRequests,
  };
}

/**
 * IP engelleme kontrolü
 */
export function isIPBlocked(ip: string): boolean {
  return BLOCKED_IPS.includes(ip);
}

/**
 * Input sanitization - Tehlikeli karakterleri temizler
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return '';
  }

  // Shell komut karakterlerini engelle
  const dangerousChars = [
    ';',
    '|',
    '&',
    '`',
    '$',
    '(',
    ')',
    '<',
    '>',
    '\n',
    '\r',
    '\0',
  ];

  let sanitized = input;
  dangerousChars.forEach((char) => {
    sanitized = sanitized.replace(new RegExp(`\\${char}`, 'g'), '');
  });

  // Base64 decode girişimlerini engelle (basit kontrol)
  if (sanitized.match(/^[A-Za-z0-9+/=]{50,}$/)) {
    logSecurityEvent('suspicious_base64', { input: input.substring(0, 100) });
  }

  return sanitized.trim();
}

/**
 * URL validation - Güvenli URL kontrolü
 */
export function isValidURL(url: string): boolean {
  try {
    const parsed = new URL(url);
    // Sadece http ve https protokollerine izin ver
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return false;
    }
    // Localhost ve private IP'leri engelle
    if (
      parsed.hostname === 'localhost' ||
      parsed.hostname.startsWith('127.') ||
      parsed.hostname.startsWith('192.168.') ||
      parsed.hostname.startsWith('10.') ||
      parsed.hostname.startsWith('172.')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Güvenlik olaylarını loglar
 */
export function logSecurityEvent(
  type:
    | 'attack'
    | 'suspicious'
    | 'blocked'
    | 'rate_limit_exceeded'
    | 'suspicious_base64'
    | 'invalid_input',
  details: Record<string, any>
): void {
  const logEntry = {
    timestamp: new Date().toISOString(),
    type,
    ...details,
  };

  // Development'ta console'a yaz
  if (process.env.NODE_ENV === 'development') {
    console.error(`[SECURITY] ${type.toUpperCase()}:`, logEntry);
  }

  // Production'da bir log servisine gönderilebilir (Sentry, LogRocket, vb.)
  // Örnek: Sentry.captureMessage(`Security event: ${type}`, { extra: logEntry });
}

/**
 * Request'i güvenlik açısından kontrol eder
 */
export function validateRequest(request: Request): {
  valid: boolean;
  reason?: string;
} {
  const ip = getClientIP(request);
  const userAgent = request.headers.get('user-agent') || '';

  // IP engelleme kontrolü
  if (isIPBlocked(ip)) {
    logSecurityEvent('blocked', { ip, reason: 'blocked_ip' });
    return { valid: false, reason: 'IP blocked' };
  }

  // Şüpheli user agent kontrolü
  const suspiciousPatterns = [
    /curl/i,
    /wget/i,
    /python/i,
    /^$/,
    /base64/i,
  ];
  if (suspiciousPatterns.some((pattern) => pattern.test(userAgent))) {
    logSecurityEvent('suspicious', {
      ip,
      userAgent,
      reason: 'suspicious_user_agent',
    });
  }

  return { valid: true };
}

