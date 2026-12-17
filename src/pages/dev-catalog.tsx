import { useMemo, useState } from "react"
import { ArrowUpRight, Box, Check, Command, Layers3, Search } from "lucide-react"
import { Link } from "react-router"

const catalog: { name: string; group: string; note: string; ready?: boolean; href?: string }[] = [
  { name: "Button", group: "Basics", note: "Hành động và trạng thái", ready: true, href: "/dev/components/button" },
  { name: "Badge", group: "Basics", note: "Nhãn trạng thái nhỏ", ready: true, href: "/dev/components/badge" },
  { name: "Avatar", group: "Basics", note: "Ảnh đại diện và fallback", ready: true, href: "/dev/components/avatar" },
  { name: "Card", group: "Basics", note: "Bề mặt chứa nội dung", ready: true, href: "/dev/components/card" },
  { name: "Separator", group: "Basics", note: "Đường phân cách nội dung", ready: true },
  { name: "Label", group: "Forms", note: "Nhãn truy cập cho trường nhập", ready: true },
  { name: "Field", group: "Forms", note: "Nhãn, mô tả và lỗi cho form field", ready: true },
  { name: "Input", group: "Forms", note: "Trường nhập một dòng", ready: true, href: "/dev/components/input" },
  { name: "Password Input", group: "Forms", note: "Nhập mật khẩu với nút hiện/ẩn", ready: true, href: "/dev/components/password-input" },
  { name: "Textarea", group: "Forms", note: "Trường nhập nhiều dòng", ready: true, href: "/dev/components/textarea" },
  { name: "Select", group: "Forms", note: "Chọn một giá trị từ danh sách", ready: true, href: "/dev/components/select" },
  { name: "Checkbox", group: "Forms", note: "Chọn hoặc bỏ chọn một tùy chọn", ready: true, href: "/dev/components/checkbox" },
  { name: "Radio Group", group: "Forms", note: "Chọn một giá trị trong nhóm", ready: true, href: "/dev/components/radio-group" },
  { name: "Switch", group: "Forms", note: "Bật hoặc tắt cài đặt", ready: true, href: "/dev/components/switch" },
  { name: "Slider", group: "Forms", note: "Chọn một giá trị trong khoảng", ready: true, href: "/dev/components/slider" },
  { name: "Breadcrumb", group: "Navigation", note: "Đường dẫn phân cấp", ready: true, href: "/dev/components/breadcrumb" },
  { name: "Tabs", group: "Navigation", note: "Chuyển giữa các vùng nội dung", ready: true, href: "/dev/components/tabs" },
  { name: "Dropdown Menu", group: "Navigation", note: "Menu hành động theo ngữ cảnh", ready: true, href: "/dev/components/dropdown-menu" },
  { name: "Navigation Menu", group: "Navigation", note: "Điều hướng giữa các khu vực", ready: true, href: "/dev/components/navigation-menu" },
  { name: "Pagination", group: "Navigation", note: "Điều hướng qua nhiều trang", ready: true, href: "/dev/components/pagination" },
  { name: "Alert", group: "Feedback", note: "Thông báo trạng thái trong trang", ready: true, href: "/dev/components/alert" },
  { name: "Dialog", group: "Feedback", note: "Hộp thoại cho nội dung tương tác", ready: true, href: "/dev/components/dialog" },
  { name: "Alert Dialog", group: "Feedback", note: "Xác nhận hành động quan trọng", ready: true, href: "/dev/components/alert-dialog" },
  { name: "Sheet", group: "Feedback", note: "Panel trượt từ cạnh màn hình", ready: true, href: "/dev/components/sheet" },
  { name: "Popover", group: "Feedback", note: "Nội dung nổi theo điểm neo", ready: true, href: "/dev/components/popover" },
  { name: "Tooltip", group: "Feedback", note: "Giải thích ngắn khi cần" },
  { name: "Sonner", group: "Feedback", note: "Thông báo toast tạm thời", ready: true, href: "/dev/components/sonner" },
  { name: "Progress", group: "Feedback", note: "Tiến độ của một tác vụ" },
  { name: "Skeleton", group: "Feedback", note: "Giữ chỗ khi nội dung đang tải", ready: true, href: "/dev/components/skeleton" },
  { name: "Accordion", group: "Content", note: "Mở rộng và thu gọn nội dung", ready: true, href: "/dev/components/accordion" },
  { name: "Collapsible", group: "Content", note: "Ẩn hoặc hiện một vùng nội dung", ready: true, href: "/dev/components/collapsible" },
  { name: "Table", group: "Content", note: "Trình bày dữ liệu dạng hàng cột" },
  { name: "Empty State", group: "Content", note: "Hướng dẫn khi chưa có dữ liệu", ready: true, href: "/dev/components/empty-state" },
]

const groups = ["Tất cả", "Basics", "Forms", "Navigation", "Feedback", "Content"]

function DevCatalog() {
  const [activeGroup, setActiveGroup] = useState("Tất cả")
  const [query, setQuery] = useState("")
  const visibleComponents = useMemo(() => {
      const normalizedQuery = query.trim().toLowerCase()
    return catalog.filter((component) => {
      const matchesGroup = activeGroup === "Tất cả" || component.group === activeGroup
      const matchesQuery = `${component.name} ${component.group} ${component.note}`.toLowerCase().includes(normalizedQuery)
      return matchesGroup && matchesQuery
    })
  }, [activeGroup, query])

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/dev" className="flex items-center gap-2.5 font-semibold tracking-tight" aria-label="beu-lab UI catalog">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Layers3 className="size-4" aria-hidden="true" /></span>
            <span>beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span>
          </Link>
          <div className="flex items-center gap-2 text-xs text-muted-foreground"><Command className="size-3.5" aria-hidden="true" /> Component library</div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-emerald-500" /> UI inventory <span className="text-border">/</span> V1
          </div>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Components</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Danh mục component dùng chung của dự án. Chọn một nhóm hoặc tìm theo tên để xem những gì đã sẵn sàng và những gì sẽ được bổ sung.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Box className="size-4" aria-hidden="true" /> {catalog.length} components</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-emerald-600" aria-hidden="true" /> {catalog.filter((item) => item.ready).length} đã có trong dự án</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-y border-border/70 py-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" aria-label="Lọc theo nhóm">
            {groups.map((group) => (
              <button
                key={group}
                type="button"
                aria-pressed={activeGroup === group}
                onClick={() => setActiveGroup(group)}
                className={`min-h-9 cursor-pointer rounded-lg px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeGroup === group ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                {group}
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <span className="sr-only">Tìm component</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Tìm component..."
              className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
        </div>

        <div className="mb-4 mt-7 flex items-center justify-between text-sm text-muted-foreground" aria-live="polite">
          <span>{activeGroup === "Tất cả" ? "Tất cả nhóm" : activeGroup}</span>
          <span>{visibleComponents.length} mục</span>
        </div>

        {visibleComponents.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleComponents.map((component, index) => (
              <article key={component.name} className="group flex min-h-44 flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-foreground/20">
                <div className="mb-7 flex min-h-10 items-start justify-between gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-muted text-muted-foreground"><span className="font-mono text-xs">{String(index + 1).padStart(2, "0")}</span></span>
                  {component.ready ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"><Check className="size-3" aria-hidden="true" /> Ready</span>
                  ) : <span className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">Trong danh sách V1</span>}
                </div>
                <div className="mt-auto flex items-end justify-between gap-4">
                  <div>
                    <div className="mb-1 text-xs text-muted-foreground">{component.group}</div>
                    <h2 className="font-medium tracking-tight">{component.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{component.note}</p>
                  </div>
                  {component.href ? (
                    <Link to={component.href} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border px-3 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      Chi tiết <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  ) : <span className="text-xs text-muted-foreground">{component.ready ? "Chi tiết sắp có" : "Sắp có"}</span>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border px-6 py-16 text-center">
            <p className="font-medium">Không tìm thấy component</p>
            <p className="mt-1 text-sm text-muted-foreground">Thử từ khoá khác hoặc chọn một nhóm khác.</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default DevCatalog
