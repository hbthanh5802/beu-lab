import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Select } from "@/components/ui/select"
import { Tabs, type TabItem } from "@/components/ui/tabs"
import { CodeExamples } from "@/components/dev/code-examples"

const orientationOptions = ["horizontal", "vertical"] as const
const profileTabs: TabItem[] = [
  { value: "overview", label: "Tổng quan", content: <div><h3 className="font-medium">Hồ sơ tài khoản</h3><p className="mt-2 text-muted-foreground">Quản lý thông tin cá nhân và tùy chọn hiển thị.</p></div> },
  { value: "billing", label: "Thanh toán", content: <div><h3 className="font-medium">Phương thức thanh toán</h3><p className="mt-2 text-muted-foreground">Xem hóa đơn và cập nhật phương thức thanh toán.</p></div> },
  { value: "security", label: "Bảo mật", content: <div><h3 className="font-medium">Cài đặt bảo mật</h3><p className="mt-2 text-muted-foreground">Quản lý mật khẩu và phiên đăng nhập.</p></div> },
  { value: "legacy", label: "Legacy", content: <p>Nội dung cũ.</p>, disabled: true },
]

function TabsDetail() {
  const [orientation, setOrientation] = useState<(typeof orientationOptions)[number]>("horizontal")
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Tabs</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Tabs</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Chuyển giữa các vùng nội dung liên quan mà không rời khỏi trang hiện tại.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-6 bg-muted/20 p-6 lg:grid-cols-[1fr_240px]">
            <div className="flex min-h-64 items-center rounded-lg border border-dashed border-border p-5">
              <Tabs tabs={profileTabs} orientation={orientation} value={activeTab} onValueChange={setActiveTab} />
            </div>
            <div className="grid content-center gap-3">
              <Select label="Hướng tab" options={orientationOptions.map((item) => ({ value: item, label: item }))} value={orientation} onValueChange={(value) => setOrientation(value as (typeof orientationOptions)[number])} />
              <p className="text-sm text-muted-foreground" aria-live="polite">Tab đang mở: {activeTab}</p>
            </div>
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Tabs đơn giản", description: "Truyền từng tab dưới dạng value, label và content; component tự chọn tab đầu nếu chưa đặt defaultValue.", code: `import { Tabs, type TabItem } from "@/components/ui/tabs"

const tabs: TabItem[] = [
  { value: "overview", label: "Tổng quan", content: <Overview /> },
  { value: "billing", label: "Thanh toán", content: <Billing /> },
]

<Tabs tabs={tabs} />` },
          { title: "Controlled tabs theo chiều dọc", description: "Dùng state khi tab đang chọn cần đồng bộ với phần khác của trang.", code: `const [tab, setTab] = useState("profile")

<Tabs
  tabs={settingsTabs}
  orientation="vertical"
  value={tab}
  onValueChange={setTab}
/>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">tabs</td><td className="px-4 py-3 font-mono">TabItem[] · bắt buộc</td><td className="px-4 py-3">Danh sách tab và nội dung tương ứng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tab đang chọn hoặc giá trị ban đầu; mặc định là tab đầu.</td></tr>
            <tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3 font-mono">(value: string) =&gt; void</td><td className="px-4 py-3">Callback khi chọn tab khác.</td></tr>
            <tr><td className="px-4 py-3 font-mono">orientation</td><td className="px-4 py-3 font-mono">horizontal · mặc định / vertical</td><td className="px-4 py-3">Hướng bố trí và điều hướng bàn phím.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh vùng Tabs.</td></tr>
          </tbody></table></div>
          <h3 className="mt-8 font-medium">Props của item</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">value</td><td className="px-4 py-3">Giá trị duy nhất để định danh tab.</td></tr><tr><td className="px-4 py-3 font-mono">label</td><td className="px-4 py-3">Nội dung trigger.</td></tr><tr><td className="px-4 py-3 font-mono">content</td><td className="px-4 py-3">ReactNode của panel.</td></tr><tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3">Vô hiệu hóa riêng tab.</td></tr></tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Radix hỗ trợ phím mũi tên, Home/End và liên kết tab/panel qua ARIA. Tab disabled không thể được chọn.</p>
        </section>
      </div>
    </main>
  )
}

export default TabsDetail
