const platforms = {
  tiktok: 'TikTok', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube',
  x: 'X', pinterest: 'Pinterest', threads: 'Threads', vimeo: 'Vimeo', unknown: 'Chưa nhận diện',
}
export type Platform = keyof typeof platforms
export type MediaType = 'video' | 'image' | 'audio'

export interface NormalizedMediaItem {
  id: string
  type: MediaType
  label: string
  url: string
  filename: string
}

export interface NormalizedResolveResult {
  platform: string
  title: string
  thumbnail?: string
  media: NormalizedMediaItem[]
  warnings?: string[]
}

const hosts = {
  tiktok: ['tiktok.com'], facebook: ['facebook.com', 'fb.watch'], instagram: ['instagram.com'],
  youtube: ['youtube.com', 'youtu.be'], x: ['x.com', 'twitter.com'], pinterest: ['pinterest.com', 'pin.it'],
  threads: ['threads.com', 'threads.net'], vimeo: ['vimeo.com'],
} satisfies Record<Exclude<Platform, 'unknown'>, string[]>

const trackingParameters = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid', 'igsh', 'igshid']

export function platformLabel(platform: string) {
  return Object.hasOwn(platforms, platform) ? platforms[platform as Platform] : platform
}

export function parseMediaUrl(value: string) {
  try {
    const url = new URL(value.trim())
    if (!['http:', 'https:'].includes(url.protocol) || url.port || url.username || url.password || url.href.length > 2048) return null
    url.hostname = url.hostname.replace(/\.$/, '')
    url.hash = ''
    if (trackingParameters.some((key) => url.searchParams.has(key))) {
      for (const key of trackingParameters) url.searchParams.delete(key)
    }
    const match = (Object.entries(hosts) as [Exclude<Platform, 'unknown'>, string[]][]).find(([, domains]) =>
      domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)),
    )
    return { url: url.href, platform: match?.[0] ?? 'unknown' } as const
  } catch {
    return null
  }
}
