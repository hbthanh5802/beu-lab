import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ImagePlus, Link2, Search, SearchX } from 'lucide-react'
import { Link } from 'react-router'
import { AppHeader } from '@/components/app-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'

const tools = [
  {
    href: '/tools/image-annotator',
    title: 'Chú thích ảnh',
    description: 'Đánh số, vẽ khung, thêm mũi tên và làm mờ thông tin trên ảnh chụp màn hình.',
    tags: ['PNG / JPG', 'Xử lý trên thiết bị'],
    icon: ImagePlus,
  },
  {
    href: '/tools/media-downloader',
    title: 'Tải media',
    description: 'Lấy link video, ảnh và audio từ bài đăng công khai.',
    tags: ['Video / Ảnh / Audio', 'ZIP'],
    icon: Link2,
  },
]

export default function ToolsHome() {
  const searchRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return

      const target = event.target
      if (event.key === '/' && target instanceof HTMLElement &&
        !target.isContentEditable && !target.closest('input, textarea, select')) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const search = query.trim().toLocaleLowerCase('vi')
  const results = tools.filter(({ title, description, tags }) =>
    [title, description, ...tags].join(' ').toLocaleLowerCase('vi').includes(search),
  )

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader activeSection="tools" />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Công cụ</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
          Tiện ích cho công việc hằng ngày, dùng ngay trong trình duyệt.
        </p>

        <div role="search" className="relative mt-6 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            ref={searchRef}
            type="search"
            aria-label="Tìm công cụ"
            aria-keyshortcuts="/"
            placeholder="Tìm theo tên hoặc chức năng…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && query && !event.nativeEvent.isComposing) {
                event.preventDefault()
                setQuery('')
              }
            }}
            className="h-11 scroll-m-20 pl-9"
          />
          {!query && <kbd aria-hidden="true" className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border bg-muted px-1.5 font-mono text-xs text-muted-foreground sm:block">/</kbd>}
        </div>

        <section className="mt-6" aria-label="Danh sách công cụ">
          <p role="status" className="sr-only">{results.length ? `${results.length} công cụ` : 'Không tìm thấy công cụ'}</p>
          {results.length ? (
            <>
              <h2 className="sr-only">Công cụ hiện có</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map(({ href, title, description, tags, icon: Icon }) => (
                  <Card key={href} className="relative shadow-none transition-colors hover:border-foreground/25">
                    <CardHeader>
                      <span className="mb-3 grid size-10 place-items-center rounded-lg bg-muted text-foreground">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base">{title}</CardTitle>
                      <CardDescription className="leading-6">{description}</CardDescription>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {tags.map((tag) => <Badge key={tag} variant="secondary" size="sm">{tag}</Badge>)}
                      </div>
                    </CardHeader>
                    <CardFooter className="mt-auto">
                      <Button asChild>
                        <Link to={href} aria-label={`Mở công cụ ${title}`} className="after:absolute after:inset-0 after:rounded-xl">
                          Mở công cụ <ArrowUpRight aria-hidden="true" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              className="rounded-xl border border-dashed border-border"
              title="Không tìm thấy công cụ"
              description="Thử tìm bằng tên, tính năng hoặc định dạng ảnh."
              icon={<SearchX />}
              action={<Button type="button" variant="outline" onClick={() => {
                setQuery('')
                searchRef.current?.focus()
              }}>Xóa tìm kiếm</Button>}
            />
          )}
        </section>
      </main>
    </div>
  )
}
