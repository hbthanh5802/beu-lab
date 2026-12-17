import { useState } from "react"
import { ArrowLeft, CircleCheck, Info, TriangleAlert } from "lucide-react"
import { Link } from "react-router"
import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { CodeExamples } from "@/components/dev/code-examples"

const variants = ["default", "info", "success", "warning", "destructive"] as const

function AlertDetail() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("success")

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Alert</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Alert</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Thông báo gắn với nội dung trang, luôn hiển thị cho đến khi nội dung thay đổi hoặc người dùng xử lý.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-6 p-6 md:grid-cols-[1fr_220px]">
            <div className="flex min-h-48 items-center"><Alert variant={variant} title={variant === "success" ? "Thay đổi đã lưu" : "Thông tin tài khoản"} description="Các thông báo quan trọng có thể giải thích trạng thái và bước tiếp theo." action={<Button size="sm" variant="outline">Xem chi tiết</Button>} /></div>
            <div className="grid content-center gap-2">{variants.map((item) => <button key={item} type="button" aria-pressed={variant === item} onClick={() => setVariant(item)} className={`min-h-9 cursor-pointer rounded-lg px-3 text-left text-sm capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${variant === item ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>{item}</button>)}</div>
          </div>
        </section>
        <section aria-labelledby="variants-heading" className="mt-14"><h2 id="variants-heading" className="text-xl font-semibold tracking-tight">Variants</h2><div className="mt-5 grid gap-3"><Alert variant="info" title="Có bản cập nhật" description="Một phiên bản mới đã sẵn sàng." icon={<Info />} /><Alert variant="success" title="Đã hoàn tất" description="Tất cả thay đổi đã được lưu." icon={<CircleCheck />} /><Alert variant="warning" title="Cần chú ý" description="Một số trường cần được kiểm tra lại." icon={<TriangleAlert />} /><Alert variant="destructive" title="Không thể lưu" description="Hãy kiểm tra kết nối rồi thử lại." /></div></section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{'<Alert variant="success" title="Đã lưu" description="Các thay đổi của bạn đã được lưu." />'}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">variant</td><td className="px-4 py-3">default, info, success, warning hoặc destructive.</td></tr><tr><td className="px-4 py-3 font-mono">title / description</td><td className="px-4 py-3">Nội dung chính và giải thích.</td></tr><tr><td className="px-4 py-3 font-mono">icon</td><td className="px-4 py-3">Thay icon mặc định của variant.</td></tr><tr><td className="px-4 py-3 font-mono">action / children</td><td className="px-4 py-3">CTA tùy chọn hoặc nội dung bổ sung.</td></tr><tr><td className="px-4 py-3 font-mono">role</td><td className="px-4 py-3">status hoặc alert; destructive mặc định dùng alert.</td></tr></tbody></table></div></section>
        <CodeExamples examples={[
          { title: "Thông báo kèm hành động", description: "Đặt bước tiếp theo ngay trong alert thay vì để người dùng tự tìm.", code: `<Alert\n  variant="warning"\n  title="Thiếu thông tin thanh toán"\n  description="Thêm phương thức thanh toán để tránh gián đoạn dịch vụ."\n  action={<Button asChild variant="outline"><a href="/billing">Cập nhật</a></Button>}\n/>` },
          { title: "Lỗi cần được thông báo ngay", description: "Destructive dùng role alert và thông báo assertive mặc định.", code: `<Alert\n  variant="destructive"\n  title="Không thể lưu thay đổi"\n  description="Kiểm tra kết nối và thử lại."\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default AlertDetail
