import { useRef, useState } from 'react'
import { Archive, AudioLines, Clipboard, Copy, Download, Expand, Image as ImageIcon, Link2, Play, Trash2, Video, X } from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { Alert } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Dialog } from '@/components/ui/dialog'
import { EmptyState } from '@/components/ui/empty-state'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from '@/components/ui/sonner-toast'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs } from '@/components/ui/tabs'
import { parseMediaUrl, platformLabel, type NormalizedMediaItem, type NormalizedResolveResult, type MediaType } from '@/lib/media'

const resolveEndpoint = `${(import.meta.env.VITE_MEDIA_API_ORIGIN ?? '').replace(/\/$/, '')}/api/media/resolve`
const historyKey = 'beu-lab:media-history'
const demoUrl = 'https://www.tiktok.com/@beu-lab/video/000'
const filters: { value: 'all' | MediaType; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'video', label: 'Video' },
  { value: 'image', label: 'Ảnh / Carousel' },
  { value: 'audio', label: 'Audio' },
]
type Recent = Pick<NormalizedResolveResult, 'title' | 'thumbnail' | 'platform'> & { url: string; type?: MediaType }

function readHistory(): Recent[] {
  try {
    const items: unknown = JSON.parse(localStorage.getItem(historyKey) ?? '[]')
    if (!Array.isArray(items)) return []
    const recent = new Map<string, Recent>()
    for (const entry of items) {
      if (!entry || typeof entry.url !== 'string' || typeof entry.title !== 'string') continue
      const source = parseMediaUrl(entry.url)
      if (!source || source.platform === 'unknown' || recent.has(source.url)) continue
      const thumbnail = typeof entry.thumbnail === 'string' && /^(https:\/\/|\/media-demo\/)/i.test(entry.thumbnail)
        ? entry.thumbnail : undefined
      const platform = typeof entry.platform === 'string' && /^[a-z0-9-]{1,40}$/.test(entry.platform) ? entry.platform : source.platform
      const type = entry.type === 'video' || entry.type === 'image' || entry.type === 'audio' ? entry.type : undefined
      recent.set(source.url, { url: source.url, title: entry.title.slice(0, 1000), platform, thumbnail, type })
      if (recent.size === 20) break
    }
    return [...recent.values()]
  } catch {
    return []
  }
}

function Thumbnail({
  url,
  className,
  type,
  alt = '',
  fallbackLabel,
  onImageStatus,
}: {
  url?: string
  className: string
  type?: MediaType
  alt?: string
  fallbackLabel?: string
  onImageStatus?: (available: boolean) => void
}) {
  return (
    <span className={`relative grid shrink-0 place-items-center overflow-hidden rounded-lg bg-muted text-muted-foreground ${className}`}>
      {fallbackLabel ? (
        <span className="grid justify-items-center gap-2 px-4 text-center">
          {type === 'video' ? <Video className="size-5" aria-hidden="true" /> : <ImageIcon className="size-5" aria-hidden="true" />}
          <span className="text-xs text-muted-foreground">{fallbackLabel}</span>
        </span>
      ) : type === 'video' ? (
        <Video className="size-5" aria-hidden="true" />
      ) : type === 'audio' ? (
        <AudioLines className="size-5" aria-hidden="true" />
      ) : (
        <ImageIcon className="size-5" aria-hidden="true" />
      )}
      {url && <img alt={alt} src={url} loading="lazy" referrerPolicy="no-referrer"
        className="absolute inset-0 size-full object-cover"
        onLoad={(event) => {
          const available = event.currentTarget.naturalWidth >= 96 && event.currentTarget.naturalHeight >= 72
          if (!available) event.currentTarget.style.display = 'none'
          onImageStatus?.(available)
        }}
        onError={(event) => { event.currentTarget.style.display = 'none'; onImageStatus?.(false) }} />}
    </span>
  )
}

function MediaPreview({ file, thumbnail, onPreview }: {
  file: NormalizedMediaItem
  thumbnail?: string
  onPreview: (file: NormalizedMediaItem) => void
}) {
  const source = file.type === 'image' ? file.url : thumbnail
  const [available, setAvailable] = useState(Boolean(source))

  return (
    <button
      type="button"
      className={`group relative block w-full overflow-hidden rounded-lg bg-muted text-left outline-none focus-visible:ring-2 focus-visible:ring-ring ${available ? 'aspect-video' : 'h-36'}`}
      onClick={() => onPreview(file)}
      aria-label={`Xem trước ${file.label}`}
    >
      <Thumbnail url={source} type={file.type} className="size-full rounded-none" alt=""
        onImageStatus={setAvailable}
        fallbackLabel={available ? undefined : file.type === 'video' ? 'Chưa có ảnh xem trước' : 'Ảnh xem trước chưa khả dụng'} />
      <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-md border border-border bg-background/95 text-foreground shadow-sm transition-colors group-hover:bg-background">
        {file.type === 'video' ? <Play className="size-4 fill-current" aria-hidden="true" /> : <Expand className="size-4" aria-hidden="true" />}
      </span>
    </button>
  )
}

function Result({ post, onRefresh }: { post: NormalizedResolveResult; onRefresh: () => void }) {
  const [zipError, setZipError] = useState('')
  const [packing, setPacking] = useState(false)
  const [audioId, setAudioId] = useState<string | null>(null)
  const [preview, setPreview] = useState<NormalizedMediaItem | null>(null)
  const packingRef = useRef(false)

  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(new URL(url, location.origin).href)
      toast.success('Đã sao chép link.')
    } catch {
      toast.error('Không sao chép được. Mở link tải để sao chép trực tiếp.')
    }
  }

  async function downloadZip() {
    if (packingRef.current) return
    packingRef.current = true
    setPacking(true)
    setZipError('')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 30_000)
    const limit = 100 * 1024 * 1024
    try {
      const { default: JSZip } = await import('jszip')
      const zip = new JSZip()
      let total = 0
      for (const [index, file] of post.media.entries()) {
        let response: Response
        try {
          response = await fetch(file.url, { credentials: 'omit', signal: controller.signal, referrerPolicy: 'no-referrer' })
        } catch (error) {
          if (controller.signal.aborted) throw new Error('Hết thời gian tải tệp để tạo ZIP.', { cause: error })
          throw new Error('Không đọc được tệp từ trình duyệt. Máy chủ media có thể chặn CORS hoặc kết nối đã gián đoạn.', { cause: error })
        }
        if (!response.ok || !response.body) throw new Error('Một tệp không còn tải được. Hãy lấy link mới và thử lại.')
        const contentType = response.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase()
        const expectedType = file.type === 'audio' && contentType === 'video/webm' || contentType?.startsWith(`${file.type}/`)
        if (!expectedType && contentType !== 'application/octet-stream' && contentType) {
          throw new Error('Máy chủ trả về một tệp không đúng định dạng media.')
        }
        const reader = response.body.getReader()
        const chunks: BlobPart[] = []
        try {
          for (;;) {
            const { done, value } = await reader.read()
            if (done) break
            total += value.byteLength
            if (total > limit) throw new Error('Tổng dung lượng tệp vượt 100 MB.')
            chunks.push(new Uint8Array(value))
          }
        } finally {
          reader.releaseLock()
        }
        const name = file.filename.replace(/[<>:"/\\|?*]/g, '_').replace(/^\.+/, '') || file.type
        zip.file(`${index + 1}-${name}`, await new Blob(chunks).arrayBuffer())
      }
      const blob = await zip.generateAsync({ type: 'blob', compression: 'STORE' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'beu-media.zip'
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
      toast.success('Đã chuẩn bị tệp ZIP.')
    } catch (error) {
      const message = controller.signal.aborted ? 'Hết thời gian tải tệp để tạo ZIP.'
        : error instanceof Error ? error.message : 'Không tạo được ZIP.'
      setZipError(`${message} Bạn vẫn có thể tải hoặc mở từng tệp trong tab Tất cả.`)
    } finally {
      controller.abort()
      window.clearTimeout(timeout)
      packingRef.current = false
      setPacking(false)
    }
  }

  function renderItem(file: NormalizedMediaItem) {
    return (
      <li key={file.id} className="grid min-w-0 content-start gap-3 rounded-xl border border-border bg-card p-3">
        {file.type !== 'audio' && <MediaPreview key={file.id + file.url} file={file} thumbnail={post.thumbnail}
          onPreview={setPreview} />}
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground" aria-hidden="true">
            {file.type === 'video' ? <Video className="size-4" /> : file.type === 'audio' ? <AudioLines className="size-4" /> : <ImageIcon className="size-4" />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium" title={file.filename}>{file.label}</p>
            <p className="truncate text-xs text-muted-foreground" title={file.filename}>{file.filename}</p>
          </div>
          <Badge variant="secondary" size="sm">{filters.find(({ value }) => value === file.type)?.label}</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          {file.type === 'audio' && <Button type="button" variant="outline" className="h-11" aria-expanded={audioId === file.id}
            onClick={() => setAudioId(audioId === file.id ? null : file.id)}>{audioId === file.id ? 'Đóng nghe thử' : 'Nghe thử'}</Button>}
          <Button type="button" variant="outline" className="h-11" onClick={() => void copy(file.url)}>
            <Copy aria-hidden="true" /> Sao chép link
          </Button>
          <Button asChild className="h-11">
            <a href={file.url} download={file.filename} target="_blank" rel="noopener noreferrer">
              <Download aria-hidden="true" /> {file.type === 'audio' ? (/\.mp3$/i.test(file.filename) ? 'Tải MP3' : 'Tải audio') : 'Tải về'}
            </a>
          </Button>
        </div>
        {file.type === 'audio' && audioId === file.id && <audio controls preload="none" aria-label={`Nghe thử ${file.label}`} src={file.url}
          className="w-full" onError={() => toast.error('Không phát được audio. Bạn có thể mở link tải trực tiếp.')} />}
      </li>
    )
  }

  const videoCount = post.media.filter(({ type }) => type === 'video').length
  const imageCount = post.media.filter(({ type }) => type === 'image').length
  const audioCount = post.media.filter(({ type }) => type === 'audio').length
  const counts: Record<'all' | MediaType, number> = {
    all: post.media.length, video: videoCount, image: imageCount, audio: audioCount,
  }

  return (
    <section className="space-y-4" aria-labelledby="media-result-heading">
      <Card className="flex flex-row items-center gap-4 p-4 shadow-none sm:gap-5">
        <Thumbnail url={post.thumbnail} type={post.media[0]?.type} className="aspect-video w-28 sm:w-40" alt="" />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">{platformLabel(post.platform)}</Badge>
            <Badge variant="outline">{post.media.length} tệp</Badge>
          </div>
          <h2 id="media-result-heading" className="line-clamp-2 break-words text-base font-semibold tracking-tight sm:text-lg">{post.title}</h2>
          <p className="text-xs text-muted-foreground">
            {[videoCount ? `${videoCount} video` : '', imageCount ? `${imageCount} ảnh` : '', audioCount ? `${audioCount} audio` : '']
              .filter(Boolean).join(' · ')}
          </p>
        </div>
      </Card>
      {post.warnings?.map((warning) => <Alert key={warning} variant="info" description={warning} />)}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {post.media.length >= 2 && <Button type="button" variant="outline" className="h-11" isLoading={packing} onClick={() => void downloadZip()}>
            {!packing && <Archive aria-hidden="true" />} {packing ? 'Đang đóng gói…' : 'Tải tất cả (.ZIP)'}
          </Button>}
          <Button type="button" variant="ghost" className="h-11" onClick={onRefresh} disabled={packing}>
            <Link2 aria-hidden="true" /> Lấy link mới
          </Button>
        </div>
      </div>
      {zipError && <Alert variant="warning" role="alert" description={zipError} />}
      <Tabs onValueChange={() => { setAudioId(null); setPreview(null) }} tabs={filters.map(({ value, label }) => {
        const files = post.media.filter(({ type }) => value === 'all' || type === value)
        return {
          value,
          label: <span className="flex items-center gap-1.5">{label}<span className="text-xs text-muted-foreground">{counts[value]}</span></span>,
          content: files.length ? (
            <ul className={`grid grid-cols-1 gap-3 ${files.length > 1 ? 'sm:grid-cols-2' : ''}`}>
              {files.map(renderItem)}
            </ul>
          ) : (
            <EmptyState className="min-h-32 rounded-lg border border-dashed border-border py-6"
              title={`Chưa có ${label.toLocaleLowerCase('vi')} trong bài đăng`}
              description="Chọn nhóm khác để xem các tệp có thể tải."
              icon={value === 'video' ? <Video /> : value === 'audio' ? <AudioLines /> : <ImageIcon />} />
          ),
        }
      })} />
      <Dialog open={!!preview} onOpenChange={(open) => { if (!open) setPreview(null) }}
        title={preview?.label ?? 'Xem trước media'}
        description={preview ? `${platformLabel(post.platform)} · ${preview.filename}` : undefined}
        className="max-w-5xl">
        {preview && (preview.type === 'image'
          ? <img src={preview.url} alt={preview.label} className="mx-auto max-h-[70svh] w-auto max-w-full rounded-lg object-contain" />
          : <video controls preload="metadata" poster={post.thumbnail} src={preview.url}
              aria-label={preview.label} className="max-h-[70svh] w-full rounded-lg bg-muted" />)}
      </Dialog>
    </section>
  )
}

export default function MediaDownloader() {
  const [url, setUrl] = useState('')
  const [recent, setRecent] = useState(readHistory)
  const [authorized, setAuthorized] = useState(true)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ post: NormalizedResolveResult; source: string } | null>(null)
  const [error, setError] = useState('')
  const [storageError, setStorageError] = useState('')
  const request = useRef(false)
  const input = useRef<HTMLInputElement>(null)
  const platform = parseMediaUrl(url)?.platform ?? 'unknown'

  function store(items: Recent[]) {
    setRecent(items)
    try {
      if (items.length) localStorage.setItem(historyKey, JSON.stringify(items))
      else localStorage.removeItem(historyKey)
      setStorageError('')
    } catch {
      setStorageError('Trình duyệt không lưu được thay đổi lịch sử.')
    }
  }

  async function resolve(value: string, refresh = false) {
    if (request.current) return
    setError('')
    const source = parseMediaUrl(value)
    if (!source || source.platform === 'unknown') {
      setError('Nhập link HTTP hoặc HTTPS từ một nền tảng được hỗ trợ.')
      input.current?.focus()
      return
    }
    request.current = true
    setUrl(source.url)
    setLoading(true)
    setResult(null)
    try {
      const response = await fetch(resolveEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: source.url, authorized, refresh }), credentials: 'same-origin', signal: AbortSignal.timeout(35_000),
      })
      if (!response.headers.get('Content-Type')?.includes('application/json')) {
        setError('Máy chủ chưa có endpoint lấy link media.')
        return
      }
      if (!response.ok) {
        const body = await response.json()
        const message = body.error ?? 'Không lấy được link. Hãy thử lại.'
        const minutes = Math.ceil(Number(body.retryAfter) / 60)
        setError(response.status === 429 && minutes > 0 ? `${message} Thử lại sau khoảng ${minutes} phút.` : message)
        return
      }
      const post: NormalizedResolveResult = await response.json()
      setResult({ post, source: source.url })
      store([{ url: source.url, platform: post.platform, title: post.title, thumbnail: post.thumbnail, type: post.media[0]?.type },
        ...recent.filter((entry) => entry.url !== source.url)].slice(0, 20))
    } catch {
      setError('Không nhận được phản hồi từ máy chủ. Hãy thử lại.')
    } finally {
      request.current = false
      setLoading(false)
    }
  }

  async function paste() {
    try {
      const value = await navigator.clipboard.readText()
      if (!request.current && value.trim()) {
        setUrl(value.trim())
        setError('')
      }
    } catch {
      setError('Không đọc được clipboard. Bạn có thể dán trực tiếp vào ô link.')
    } finally {
      input.current?.focus()
    }
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader activeSection="tools" />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <Breadcrumb ariaLabel="Đường dẫn" items={[{ label: 'Công cụ', to: '/' }, { label: 'Tải media' }]} className="-ml-2 mb-2" />
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Tải media</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">Lấy link video, ảnh và audio từ bài đăng công khai.</p>
        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-4">
            <form noValidate className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5"
              onSubmit={(event) => { event.preventDefault(); void resolve(url) }}>
              <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
                <Label htmlFor="media-url">Link bài đăng</Label>
                {url && <Badge variant="secondary" role="status">{platformLabel(platform)}</Badge>}
              </div>
              <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                <Input ref={input} id="media-url" type="url" placeholder="https://…" autoComplete="off" spellCheck={false}
                  className="h-11 w-full min-w-0 sm:flex-1" value={url} disabled={loading} aria-describedby={error ? 'media-error' : undefined}
                  onChange={(event) => { setUrl(event.target.value); setError('') }} />
                <Button type="button" className="h-11 flex-1 sm:flex-none" variant="outline" disabled={loading} onClick={() => void paste()}>
                  <Clipboard aria-hidden="true" /> Dán
                </Button>
                <Button type="button" variant="outline" size="icon" className="size-11" aria-label="Xóa link"
                  disabled={!url || loading} onClick={() => { setUrl(''); setError(''); setResult(null); input.current?.focus() }}>
                  <X aria-hidden="true" />
                </Button>
                <Button type="submit" className="h-11 flex-1 sm:flex-none" isLoading={loading}>
                  {!loading && <Link2 aria-hidden="true" />} {loading ? 'Đang lấy link…' : 'Lấy link'}
                </Button>
              </div>
              <Checkbox label="Tôi sở hữu hoặc có quyền tải nội dung này." checked={authorized} disabled={loading}
                onCheckedChange={(checked) => setAuthorized(checked === true)} />
              {import.meta.env.DEV && import.meta.env.MEDIA_DEMO && <Button type="button" variant="link" className="h-11 px-0" disabled={loading}
                onClick={() => void resolve(demoUrl)}>Thử link mẫu</Button>}
              {error && <Alert id="media-error" variant="destructive" description={error} />}
            </form>
            {loading && <div aria-busy="true" role="status" className="space-y-4">
              <span className="sr-only">Đang lấy link media</span>
              <div className="flex items-center gap-4 rounded-xl border border-border p-4" aria-hidden="true">
                <Skeleton className="aspect-video w-28 rounded-lg motion-reduce:animate-none sm:w-40" />
                <div className="flex-1 space-y-2"><Skeleton className="h-5 w-24 motion-reduce:animate-none" /><Skeleton className="h-6 w-2/3 motion-reduce:animate-none" /></div>
              </div>
              <Skeleton className="h-10 w-64 max-w-full motion-reduce:animate-none" />
              <div className="grid gap-3 sm:grid-cols-2" aria-hidden="true"><Skeleton className="h-44 w-full rounded-xl motion-reduce:animate-none" /><Skeleton className="hidden h-44 w-full rounded-xl motion-reduce:animate-none sm:block" /></div>
            </div>}
            {result && <Result post={result.post} onRefresh={() => void resolve(result.source, true)} />}
          </div>
          <section aria-labelledby="media-history-heading" className="min-w-0 rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-x-2">
              <h2 id="media-history-heading" className="text-base font-semibold">Lịch sử gần nhất</h2>
              {recent.length > 0 && <Button type="button" variant="ghost" className="h-11" disabled={loading} onClick={() => store([])}>Xóa tất cả</Button>}
            </div>
            {storageError && <p role="status" className="mt-2 text-sm text-muted-foreground">{storageError}</p>}
            {recent.length ? (
              <ul className="mt-2 divide-y divide-border">
                {recent.map((entry) => <li key={entry.url} className="flex items-center gap-1 py-1.5">
                  <Button type="button" variant="ghost" disabled={loading} className="h-auto min-h-11 min-w-0 flex-1 justify-start p-1 text-left"
                    onClick={() => void resolve(entry.url)}>
                    <Thumbnail url={entry.thumbnail} type={entry.type} className="size-10" alt="" />
                    <span className="min-w-0"><span className="block truncate">{entry.title}</span>
                      <span className="block text-xs text-muted-foreground">{platformLabel(entry.platform)}</span></span>
                  </Button>
                  <Button type="button" variant="ghost" size="icon" className="size-11" disabled={loading}
                    aria-label={`Xóa ${entry.title} khỏi lịch sử`} onClick={() => store(recent.filter((item) => item.url !== entry.url))}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                </li>)}
              </ul>
            ) : <p className="mt-2 text-sm leading-6 text-muted-foreground">Các link đã lấy sẽ xuất hiện trên thiết bị này.</p>}
          </section>
        </div>
        <footer className="mt-8 border-t border-border pt-4 text-sm leading-6 text-muted-foreground">
          Chỉ hỗ trợ nội dung công khai. Bạn chịu trách nhiệm tuân thủ bản quyền và điều khoản của từng nền tảng.
        </footer>
      </main>
    </div>
  )
}
