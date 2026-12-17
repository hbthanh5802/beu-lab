import type { ReactNode } from 'react'
import { Boxes, House, Wrench } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Button } from '@/components/ui/button'

type AppSection = 'tools' | 'dev'

type AppHeaderProps = {
  activeSection: AppSection
  contextLabel?: string
  actions?: ReactNode
}

function AppHeader({ activeSection, contextLabel, actions }: AppHeaderProps) {
  const { pathname } = useLocation()
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="beu-lab — trang công cụ" className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Boxes className="size-4" aria-hidden="true" /></span>
          <span className="text-sm font-semibold tracking-tight">beu-lab</span>
        </Link>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-0.5 sm:gap-1">
          <Button asChild size="sm" variant={activeSection === 'tools' ? 'secondary' : 'ghost'} className="px-2 sm:px-2.5">
            <Link to="/" aria-label="Công cụ" aria-current={pathname === '/' ? 'page' : undefined} title="Công cụ">
              <House aria-hidden="true" /><span className="hidden sm:inline">Công cụ</span>
            </Link>
          </Button>
          {import.meta.env.DEV && activeSection === 'dev' && (
            <Button asChild size="sm" variant="secondary" className="px-2 sm:px-2.5">
              <Link to="/dev" aria-label="UI / Dev" aria-current={pathname === '/dev' ? 'page' : undefined} title="UI / Dev">
                <Wrench aria-hidden="true" /><span className="hidden sm:inline">UI / Dev</span>
              </Link>
            </Button>
          )}
        </nav>

        {contextLabel && <span className="hidden truncate border-l border-border pl-3 text-sm text-muted-foreground md:block">{contextLabel}</span>}

        <div className="ml-auto flex min-w-0 items-center justify-end gap-1.5 sm:gap-2">
          {actions}
        </div>
      </div>
    </header>
  )
}

export { AppHeader, type AppHeaderProps }
