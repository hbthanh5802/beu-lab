import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { NavigationMenu, type NavigationMenuItem } from "@/components/ui/navigation-menu"
import { CodeExamples } from "@/components/dev/code-examples"

const menuItems: NavigationMenuItem[] = [
  {
    value: "products",
    label: "Sản phẩm",
    items: [
      { label: "Component library", to: "/dev", description: "Các UI component dùng chung trong dự án." },
      { label: "Design system", to: "/dev/components/button", description: "Tokens và các pattern giao diện." },
    ],
  },
  {
    value: "resources",
    label: "Tài nguyên",
    items: [
      { label: "Hướng dẫn bắt đầu", to: "/dev/components/input", description: "Cách dùng các component form." },
      { label: "Ví dụ tương tác", to: "/dev/components/dialog", description: "Các pattern cho luồng người dùng." },
    ],
  },
  { label: "Components", to: "/dev" },
]

function NavigationMenuDetail() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Navigation Menu</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Navigation Menu</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Điều hướng cấp cao cho header website, hỗ trợ link trực tiếp và nhóm link có mô tả.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="min-h-56 bg-muted/20 p-8">
            <div className="rounded-xl border border-border bg-background p-3">
              <NavigationMenu ariaLabel="Điều hướng ví dụ" items={menuItems} />
            </div>
            <p className="mt-6 text-sm leading-6 text-muted-foreground">Di chuột, nhấn Tab hoặc dùng phím mũi tên để mở nhóm. Nhấn Escape để đóng menu và trả focus về trigger.</p>
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Link trực tiếp và nhóm link", description: "Dùng `to` cho route nội bộ; nhóm có `value` riêng và danh sách item con.", code: `import { NavigationMenu, type NavigationMenuItem } from "@/components/ui/navigation-menu"

const items: NavigationMenuItem[] = [
  { label: "Bảng giá", to: "/pricing" },
  {
    value: "products",
    label: "Sản phẩm",
    items: [
      { label: "Tổng quan", to: "/products", description: "Khám phá sản phẩm." },
      { label: "Tích hợp", to: "/integrations", description: "Kết nối công cụ của bạn." },
    ],
  },
]

<NavigationMenu items={items} />` },
          { title: "Điều khiển nhóm đang mở", description: "Dùng controlled value khi cần đồng bộ menu với trạng thái hoặc luồng điều hướng bên ngoài.", code: `<NavigationMenu
  items={items}
  value={openMenu}
  onValueChange={setOpenMenu}
  activationMode="manual"
  orientation="horizontal"
/>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">items</td><td className="px-4 py-3 font-mono">NavigationMenuItem[] · bắt buộc</td><td className="px-4 py-3">Link trực tiếp hoặc các nhóm menu.</td></tr>
            <tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Nhóm đang mở hoặc nhóm mở ban đầu.</td></tr>
            <tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3 font-mono">(value: string) =&gt; void</td><td className="px-4 py-3">Nhận nhóm được mở; chuỗi rỗng nghĩa là đóng hết.</td></tr>
            <tr><td className="px-4 py-3 font-mono">orientation</td><td className="px-4 py-3 font-mono">horizontal · mặc định / vertical</td><td className="px-4 py-3">Hướng bố trí danh sách điều hướng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">activationMode</td><td className="px-4 py-3 font-mono">automatic · mặc định / manual</td><td className="px-4 py-3">Mở nhóm khi focus/hover hoặc chỉ khi nhấn trigger.</td></tr>
            <tr><td className="px-4 py-3 font-mono">ariaLabel / className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tên accessible của nav và class tùy chỉnh.</td></tr>
          </tbody></table></div>
          <h3 className="mt-8 font-medium">Props của item</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Dạng item</th><th className="px-4 py-3 font-medium">Props</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">Link trực tiếp</td><td className="px-4 py-3 font-mono">label / to</td><td className="px-4 py-3">Điều hướng thẳng tới một route nội bộ.</td></tr><tr><td className="px-4 py-3 font-mono">Nhóm</td><td className="px-4 py-3 font-mono">value / label / items</td><td className="px-4 py-3">Trigger mở panel chứa link con.</td></tr><tr><td className="px-4 py-3 font-mono">Link con</td><td className="px-4 py-3 font-mono">label / to / description?</td><td className="px-4 py-3">Link trong panel; mô tả giúp giải thích đích đến.</td></tr></tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Các trigger và link dùng vùng bấm tối thiểu 36px; Radix cung cấp điều hướng bàn phím, focus và đóng menu bằng Escape.</p>
        </section>
      </div>
    </main>
  )
}

export default NavigationMenuDetail
