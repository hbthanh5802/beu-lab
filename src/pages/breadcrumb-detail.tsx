import { ArrowLeft, Layers3 } from "lucide-react"
import { Link } from "react-router"
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb"
import { CodeExamples } from "@/components/dev/code-examples"

const exampleItems: BreadcrumbItem[] = [
  { label: "Components", to: "/dev" },
  { label: "Tài liệu Radix", href: "https://www.radix-ui.com/primitives/docs/components", target: "_blank" },
  { label: "Breadcrumb", icon: <Layers3 className="size-4" />, current: true },
]

function BreadcrumbDetail() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <Breadcrumb ariaLabel="Đường dẫn trang" items={[{ label: "Components", to: "/dev" }, { label: "Breadcrumb" }]} />
        <div className="mt-7 flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Breadcrumb</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Cho người dùng biết vị trí hiện tại trong hệ thống phân cấp và quay lại các cấp cha.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-6 bg-muted/20 p-8">
            <Breadcrumb items={exampleItems} separator={<span className="text-xs">/</span>} />
            <Breadcrumb items={[{ label: "Components", to: "/dev" }, { label: "Sắp ra mắt", to: "/dev/components", disabled: true }, { label: "Breadcrumb" }]} />
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Đường dẫn nội bộ", description: "Dùng `to` cho route nội bộ; mục cuối tự được đánh dấu là trang hiện tại.", code: `import { Breadcrumb } from "@/components/ui/breadcrumb"

<Breadcrumb
  items={[
    { label: "Trang chủ", to: "/" },
    { label: "Tài liệu", to: "/docs" },
    { label: "Accordion" },
  ]}
/>` },
          { title: "Icon, external link và mục disabled", description: "External link nhận target/rel; khi target là _blank, component tự thêm rel an toàn nếu chưa được truyền.", code: `import { Layers3 } from "lucide-react"

<Breadcrumb
  separator={<span>/</span>}
  items={[
    { label: "Components", to: "/dev" },
    { label: "Tài liệu Radix", href: "https://www.radix-ui.com", target: "_blank" },
    { label: "Breadcrumb", icon: <Layers3 />, current: true },
  ]}
/>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">items</td><td className="px-4 py-3 font-mono">BreadcrumbItem[] · bắt buộc</td><td className="px-4 py-3">Các cấp đường dẫn theo thứ tự hiển thị.</td></tr>
            <tr><td className="px-4 py-3 font-mono">separator</td><td className="px-4 py-3 font-mono">ReactNode · chevron</td><td className="px-4 py-3">Dấu phân cách chung giữa các mục.</td></tr>
            <tr><td className="px-4 py-3 font-mono">ariaLabel</td><td className="px-4 py-3 font-mono">string · “Breadcrumb”</td><td className="px-4 py-3">Tên vùng điều hướng cho screen reader.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh vùng nav.</td></tr>
          </tbody></table></div>
          <h3 className="mt-8 font-medium">Props của item</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">label</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Nội dung hiển thị của mục.</td></tr>
            <tr><td className="px-4 py-3 font-mono">to / href</td><td className="px-4 py-3 font-mono">To / string</td><td className="px-4 py-3">Một trong hai: route nội bộ hoặc URL ngoài.</td></tr>
            <tr><td className="px-4 py-3 font-mono">icon</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Icon trang trí, ẩn khỏi cây trợ năng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">current</td><td className="px-4 py-3 font-mono">boolean</td><td className="px-4 py-3">Đánh dấu trang hiện tại; mặc định là mục cuối.</td></tr>
            <tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3 font-mono">boolean</td><td className="px-4 py-3">Hiển thị nhưng không điều hướng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">target / rel / className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Target/rel dành cho href; className tùy chỉnh riêng item.</td></tr>
          </tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Mục hiện tại được render thành nội dung thường với `aria-current="page"`; `to` và `href` loại trừ nhau.</p>
        </section>
      </div>
    </main>
  )
}

export default BreadcrumbDetail
