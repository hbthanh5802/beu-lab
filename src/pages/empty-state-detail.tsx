import { useState } from "react"
import { ArrowLeft, FolderOpen, Inbox, Search } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { CodeExamples } from "@/components/dev/code-examples"

const examples = [
  { title: "Chưa có dữ liệu", description: "Tạo mục đầu tiên để bắt đầu xây dựng danh sách của bạn.", icon: <FolderOpen /> },
  { title: "Không có kết quả", description: "Thử từ khóa khác hoặc xóa bộ lọc hiện tại.", icon: <Search /> },
  { title: "Hộp thư trống", description: "Khi có cập nhật mới, chúng sẽ xuất hiện ở đây.", icon: <Inbox /> },
]

function EmptyStateDetail() {
  const [example, setExample] = useState(0)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Empty State</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Empty State</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Hướng dẫn người dùng khi danh sách hoặc khu vực nội dung chưa có dữ liệu, kèm bước tiếp theo tùy chọn.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid md:grid-cols-[1fr_220px]">
            <div className="flex min-h-80 items-center justify-center bg-muted/20 p-6"><EmptyState title={examples[example].title} description={examples[example].description} icon={examples[example].icon} action={<Button>{example === 1 ? "Xóa bộ lọc" : "Tạo mới"}</Button>} /></div>
            <div className="grid content-center gap-2 border-t border-border p-5 md:border-t-0 md:border-l">{examples.map((item, index) => <button key={item.title} type="button" aria-pressed={example === index} onClick={() => setExample(index)} className={`min-h-9 cursor-pointer rounded-lg px-3 text-left text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${example === index ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{item.title}</button>)}</div>
          </div>
        </section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{'<EmptyState title="Chưa có dự án" description="Tạo dự án đầu tiên để bắt đầu." action={<Button>Tạo dự án</Button>} />'}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">title</td><td className="px-4 py-3">Tiêu đề bắt buộc.</td></tr><tr><td className="px-4 py-3 font-mono">description</td><td className="px-4 py-3">Giải thích trạng thái hoặc hướng dẫn tiếp theo.</td></tr><tr><td className="px-4 py-3 font-mono">icon</td><td className="px-4 py-3">Icon minh họa tùy chọn.</td></tr><tr><td className="px-4 py-3 font-mono">action</td><td className="px-4 py-3">CTA tùy chọn, thường là Button hoặc Link.</td></tr><tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3">Tùy chỉnh bố cục ngoài theo vùng chứa.</td></tr></tbody></table></div></section>
        <CodeExamples examples={[
          { title: "Lần đầu sử dụng", description: "Giải thích cách bắt đầu và đưa ra một CTA chính.", code: `<EmptyState\n  icon={<FolderOpen />}\n  title="Chưa có dự án"\n  description="Tạo dự án đầu tiên để bắt đầu quản lý công việc."\n  action={<Button onClick={createProject}>Tạo dự án</Button>}\n/>` },
          { title: "Không tìm thấy kết quả", description: "Nêu cách khôi phục danh sách sau khi tìm kiếm hoặc lọc.", code: `<EmptyState\n  icon={<Search />}\n  title="Không có kết quả phù hợp"\n  description="Thử từ khóa khác hoặc xóa bộ lọc hiện tại."\n  action={<Button variant="outline" onClick={clearFilters}>Xóa bộ lọc</Button>}\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default EmptyStateDetail
