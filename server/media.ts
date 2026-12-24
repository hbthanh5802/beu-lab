import { parseMediaUrl, type NormalizedResolveResult, type Platform } from '../src/lib/media.ts'
import { resolveSaverApi } from './media/adapters/saverapi.ts'
import { readJson, ResolveError } from './media/response.ts'

export const mediaPath = '/api/media/resolve'
export const maxRequestBytes = 8192
const ttl = 600
const invalidUrl = 'Nhập link HTTP hoặc HTTPS từ một nền tảng được hỗ trợ.'

type MediaEnv = {
  MEDIA_PROVIDER?: string
  SAVERAPI_KEY?: string
  MEDIA_ALLOWED_ORIGINS?: string
  MEDIA_RATE_LIMIT?: string
}
type MediaOptions = {
  cache?: Pick<Cache, 'match' | 'put'>
  limit?: (ip: string) => Promise<boolean>
  fetcher?: typeof fetch
}

function mock(platform: Platform): NormalizedResolveResult {
  const media = ['01', '02'].map((id) => ({
    id, type: 'image' as const, label: `Ảnh ${id}`, url: `/media-demo/beu-${id}.png`, filename: `beu-${id}.png`,
  }))
  return { platform, title: 'Bộ media mẫu của beu-lab', thumbnail: media[0].url, media,
    warnings: ['Đây là dữ liệu mẫu. Link đã nhập chưa được gửi đến nền tảng.'] }
}

function cacheSeconds(result: NormalizedResolveResult) {
  const now = Date.now() / 1000
  let seconds = ttl
  for (const url of [...result.media.map((file) => file.url), result.thumbnail]) {
    if (!url?.startsWith('https://')) continue
    const params = new URL(url).searchParams
    const expiry = params.get('Expires') ?? params.get('expires') ?? params.get('exp')
    if (expiry && /^\d{10}(\d{3})?$/.test(expiry)) {
      seconds = Math.min(seconds, Math.floor(Number(expiry) / (expiry.length === 13 ? 1000 : 1) - now - 15))
    }
  }
  return seconds
}

export function createMediaHandler(env: MediaEnv, options: MediaOptions = {}) {
  const provider = env.MEDIA_PROVIDER ?? 'saverapi'
  const origins = new Set(env.MEDIA_ALLOWED_ORIGINS?.split(',').map((origin) => origin.trim()).filter(Boolean))
  const requestLimit = Number(env.MEDIA_RATE_LIMIT ?? '15')
  const limit = Number.isSafeInteger(requestLimit) && requestLimit > 0 ? requestLimit : 15
  // shortcut: local cache and IP quotas are per process, use Worker bindings for production.
  const entries = new Map<string, { result: NormalizedResolveResult; expires: number }>()
  const quotas = new Map<string, number>()
  const pending = new Map<string, Promise<NormalizedResolveResult>>()
  let windowEnds = 0

  function allowLocal(ip: string) {
    const now = Date.now()
    if (now >= windowEnds) {
      quotas.clear()
      windowEnds = now + 60_000
    }
    const used = quotas.get(ip) ?? 0
    if (used >= limit || (!quotas.has(ip) && quotas.size >= 5000)) return false
    quotas.set(ip, used + 1)
    return true
  }

  async function resolve(source: NonNullable<ReturnType<typeof parseMediaUrl>>, key: string) {
    const result = await resolveSaverApi(source, env.SAVERAPI_KEY, options.fetcher)
    const seconds = cacheSeconds(result)
    if (options.cache) {
      const shared = Response.json(result, { headers: { 'Cache-Control': `public, max-age=${Math.max(seconds, 0)}` } })
      // A zero-TTL write may be rejected; an older entry is already bounded by its original TTL.
      if (seconds > 0) await options.cache.put(key, shared).catch(() => {})
    } else {
      entries.delete(key)
      if (seconds > 0) {
        if (entries.size >= 1000) entries.delete(entries.keys().next().value!)
        entries.set(key, { result, expires: Date.now() + seconds * 1000 })
      }
    }
    return result
  }

  return async (request: Request, ip: string) => {
    const route = new URL(request.url)
    const origin = request.headers.get('Origin')
    const headers = new Headers({ 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', Vary: 'Origin' })
    const fail = (error: ResolveError) => {
      if (error.retryAfter) headers.set('Retry-After', String(error.retryAfter))
      return Response.json({ code: error.code, error: error.message, retryAfter: error.retryAfter }, { status: error.status, headers })
    }
    if (origin && origin !== route.origin) {
      if (!origins.has(origin)) return fail(new ResolveError(403, 'origin_denied', 'Origin không được phép gọi dịch vụ tải media.'))
      headers.set('Access-Control-Allow-Origin', origin)
    }
    if (request.method === 'OPTIONS') {
      headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS')
      headers.set('Access-Control-Allow-Headers', 'Content-Type')
      return new Response(null, { status: 204, headers })
    }
    if (request.method !== 'POST') {
      headers.set('Allow', 'POST, OPTIONS')
      return fail(new ResolveError(405, 'invalid_method', 'Endpoint chỉ hỗ trợ POST.'))
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') ?? '')) {
      return fail(new ResolveError(415, 'invalid_content_type', 'Yêu cầu phải gửi JSON từ trang công cụ.'))
    }

    try {
      if (Number(request.headers.get('Content-Length')) > maxRequestBytes) throw new RangeError('Request too large')
      let body: Record<string, unknown>
      try { body = await readJson(request.body, maxRequestBytes) }
      catch (error) {
        if (error instanceof RangeError) throw error
        throw new ResolveError(400, 'invalid_json', 'Dữ liệu gửi lên không hợp lệ.', undefined, { cause: error })
      }

      const source = typeof body.url === 'string' ? parseMediaUrl(body.url) : null
      if (!source || source.platform === 'unknown') return fail(new ResolveError(400, 'invalid_url', invalidUrl))
      if (provider === 'mock') return Response.json(mock(source.platform), { headers })
      if (provider !== 'saverapi' || !env.SAVERAPI_KEY?.trim()) {
        return fail(new ResolveError(503, 'provider_config', 'Dịch vụ tải media chưa được cấu hình.'))
      }
      if (body.authorized !== true) {
        return fail(new ResolveError(403, 'authorization_required', 'Xác nhận bạn sở hữu hoặc có quyền tải nội dung này.'))
      }

      const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(source.url))
      const digest = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')
      const key = `${route.origin}${mediaPath}/saverapi-v1/${digest}`
      if (body.refresh !== true) {
        if (options.cache) {
          const cached = await options.cache.match(key).catch(() => undefined)
          if (cached) return new Response(cached.body, { headers: { ...Object.fromEntries(headers), 'Content-Type': 'application/json' } })
        } else {
          const cached = entries.get(key)
          if (cached && cached.expires > Date.now()) return Response.json(cached.result, { headers })
          entries.delete(key)
        }
      }

      let task = pending.get(key)
      if (!task) {
        const allowed = options.limit ? await options.limit(ip) : allowLocal(ip)
        task = pending.get(key)
        if (!task) {
          if (!allowed || pending.size >= 100) {
            return fail(new ResolveError(429, 'rate_limit', 'Có quá nhiều yêu cầu. Vui lòng thử lại sau.', 60))
          }
          task = resolve(source, key).finally(() => { pending.delete(key) })
          pending.set(key, task)
        }
      }
      return Response.json(await task, { headers })
    } catch (error) {
      if (error instanceof ResolveError) return fail(error)
      if (error instanceof RangeError) return fail(new ResolveError(413, 'body_too_large', 'Link quá dài.'))
      return fail(new ResolveError(502, 'provider_failure', 'Không lấy được link từ nhà cung cấp. Hãy thử lại.'))
    }
  }
}
