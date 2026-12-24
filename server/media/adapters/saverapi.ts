import { platformLabel, type MediaType, type NormalizedResolveResult } from '../../../src/lib/media.ts'
import { readJson, ResolveError } from '../response.ts'

const endpoint = 'https://saverapi.net/api/all-in-one-downloader-api'
const types = {
  image: { label: 'Ảnh', extension: 'jpg', allowed: /^(jpe?g|png|webp|gif|avif|heic|heif|bmp|tiff)$/i },
  video: { label: 'Video', extension: 'mp4', allowed: /^(mp4|webm|mov|m4v|mkv)$/i },
  audio: { label: 'Audio', extension: '', allowed: /^(mp3|m4a|aac|ogg|opus|wav|flac|webm)$/i },
}
const errors: Record<number, [number, string, string]> = {
  400: [400, 'invalid_url', 'Link không hợp lệ hoặc nền tảng chưa được hỗ trợ.'],
  401: [503, 'provider_config', 'Dịch vụ tải media đang gặp lỗi cấu hình. Vui lòng thử lại sau.'],
  402: [402, 'provider_credits', 'Dịch vụ tải media đã hết credits. Vui lòng thử lại sau.'],
  403: [503, 'provider_plan', 'Gói dịch vụ tải media chưa hoạt động hoặc đã hết hạn.'],
  429: [429, 'provider_rate_limit', 'Nhà cung cấp nhận quá nhiều yêu cầu. Vui lòng thử lại sau.'],
  504: [504, 'provider_timeout', 'Nguồn phản hồi quá lâu. Hãy thử lại sau.'],
}

function publicAsset(value: unknown) {
  if (typeof value !== 'string' || value.length > 8192) return undefined
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port ||
      !url.hostname.includes('.') || /^\d+(\.\d+){3}$|\.(localhost|internal|local|test|invalid)\.?$/i.test(url.hostname)) return undefined
    return url
  } catch {
    return undefined
  }
}

async function retryDelay(response: Response) {
  const header = response.headers.get('Retry-After')
  const seconds = header && (/^\d+$/.test(header) ? Number(header) : (Date.parse(header) - Date.now()) / 1000)
  if (typeof seconds === 'number' && Number.isFinite(seconds) && seconds > 0) {
    const cancellation = response.body?.cancel()
    if (cancellation) await cancellation.catch(() => {})
    return Math.ceil(seconds)
  }
  const data = await readJson(response.body, 32_768).catch(() => ({} as Record<string, unknown>))
  const window = data.limit
  if (window !== 'second' && window !== 'hour' && window !== 'daily') return undefined
  const reset = (data.resetAt as Record<string, unknown> | null)?.[window]
  return typeof reset === 'number' && Number.isFinite(reset) && reset > Date.now()
    ? Math.ceil((reset - Date.now()) / 1000) : undefined
}

export async function resolveSaverApi(
  source: { url: string; platform: string },
  apiKey: string | undefined,
  fetcher: typeof fetch = fetch,
): Promise<NormalizedResolveResult> {
  if (!apiKey?.trim()) throw new ResolveError(...errors[401])
  const url = new URL(endpoint)
  url.searchParams.set('url', source.url)
  const signal = AbortSignal.timeout(30_000)
  let phase = 'request'
  try {
    let response = await fetcher(url, {
      headers: { 'x-api-key': apiKey.trim(), Accept: 'application/json' },
      redirect: 'manual', signal,
    })
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('Location')
      if (!location) throw new Error('Provider redirect without location')
      const destination = new URL(location, url)
      if (destination.protocol !== 'https:' || destination.hostname !== url.hostname || destination.port) {
        throw new Error('Provider redirected outside its trusted origin')
      }
      await response.body?.cancel().catch(() => {})
      response = await fetcher(destination, {
        headers: { 'x-api-key': apiKey.trim(), Accept: 'application/json' },
        redirect: 'error', signal,
      })
    }
    if (!response.ok) {
      const retryAfter = response.status === 429 ? await retryDelay(response) : undefined
      if (response.status !== 429) void response.body?.cancel().catch(() => {})
      const [status, code, message] = errors[response.status] ??
        [502, 'provider_failure', 'Nhà cung cấp gặp lỗi. Hãy thử lại sau.']
      throw new ResolveError(status, code, message, retryAfter)
    }
    phase = 'response_body'
    const data = await readJson(response.body, 65_536)
    phase = 'normalize_response'
    const file = publicAsset(data.download_url)
    const type = typeof data.type === 'string' ? data.type.toLowerCase() : ''
    if (data.error === true || !file || !Object.hasOwn(types, type)) {
      throw new ResolveError(422, 'media_unavailable', 'Không tìm thấy tệp có thể tải. Hãy kiểm tra bài đăng còn công khai và thử lại.')
    }
    const mediaType = type as MediaType
    const { label, extension, allowed } = types[mediaType]
    const hosting = typeof data.hosting === 'string' ? data.hosting.trim().toLowerCase() : ''
    const platform = hosting === 'twitter' || hosting === 'x/twitter' ? 'x' :
      (/^[a-z0-9-]{1,40}$/.test(hosting) ? hosting : source.platform)
    const title = typeof data.caption === 'string' ? data.caption.trim().slice(0, 1000) : ''
    const thumbnail = publicAsset(data.thumb)?.href ?? (type === 'image' ? file.href : undefined)
    const urlExtension = /\.([a-z0-9]+)$/i.exec(file.pathname)?.[1] ?? ''
    const fileExtension = allowed.test(urlExtension) ? urlExtension.toLowerCase() : extension
    const filename = `${platform}-${type}${fileExtension ? `.${fileExtension}` : ''}`
    return {
      platform, title: title || `${platformLabel(platform)} · Bài đăng`, thumbnail,
      media: [{ id: `${platform}-${type}-1`, type: mediaType, label, url: file.href, filename }],
    }
  } catch (error) {
    if (error instanceof ResolveError) throw error
    const cause = error instanceof Error ? error.cause : undefined
    const causeCode = cause && typeof cause === 'object' && 'code' in cause && typeof cause.code === 'string' && /^[A-Z0-9_-]{1,64}$/.test(cause.code)
      ? cause.code : undefined
    console.error('[media] SaverAPI request failed', {
      phase,
      errorName: error instanceof Error ? error.name : 'UnknownError',
      causeCode,
    })
    if (signal.aborted) throw new ResolveError(...errors[504], undefined, { cause: error })
    throw new ResolveError(502, 'provider_failure', 'Không đọc được phản hồi từ nhà cung cấp. Hãy thử lại sau.', undefined, { cause: error })
  }
}
