import { useState } from "react"
import { ArrowLeft, Copy, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { DropdownMenu, type DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { CodeExamples } from "@/components/dev/code-examples"

function DropdownMenuDetail() {
  const [lastAction, setLastAction] = useState("Chưa chọn hành động")
  const items: DropdownMenuItem[] = [
    { label: "Chỉnh sửa", icon: <Pencil />, shortcut: "⌘E", onSelect: () => setLastAction("Đã chọn Chỉnh sửa") },
    { label: "Sao chép", icon: <Copy />, onSelect: () => setLastAction("Đã chọn Sao chép") },
    { type: "separator" },
    { label: "Lưu trữ", disabled: true },
    { label: "Xóa", icon: <Trash2 />, variant: "destructive", onSelect: () => setLastAction("Đã chọn Xóa") },
  ]

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link to="/dev" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components
          </Link>
          <span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground">
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Dropdown Menu</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Dropdown Menu</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Menu hành động mở từ một trigger. Hỗ trợ icon, phím tắt, mục bị vô hiệu hóa và hành động nguy hiểm.</p>

        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="playground-heading" className="font-medium">Playground</h2>
            <span className="text-xs text-muted-foreground">Mở menu và chọn một hành động</span>
          </div>
          <div className="flex min-h-60 flex-col items-center justify-center gap-4 bg-muted/20 p-8">
            <DropdownMenu
              trigger={<Button variant="outline"><MoreHorizontal aria-hidden="true" /> Tác vụ</Button>}
              items={items}
              align="end"
            />
            <p className="text-sm text-muted-foreground" aria-live="polite">{lastAction}</p>
          </div>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Truyền một React element làm trigger và danh sách item theo thứ tự cần hiển thị.</p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`<DropdownMenu
  trigger={<Button variant="outline">Tác vụ</Button>}
  items={[
    { label: "Chỉnh sửa", onSelect: handleEdit },
    { label: "Sao chép", onSelect: handleCopy },
    { type: "separator" },
    { label: "Xóa", variant: "destructive", onSelect: handleDelete },
  ]}
/>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><td className="px-4 py-3 font-mono">trigger</td><td className="px-4 py-3 font-mono">ReactElement · bắt buộc</td><td className="px-4 py-3">Phần tử tương tác mở menu, thường là Button.</td></tr>
                <tr><td className="px-4 py-3 font-mono">items</td><td className="px-4 py-3 font-mono">DropdownMenuItem[] · bắt buộc</td><td className="px-4 py-3">Danh sách action item và separator theo thứ tự.</td></tr>
                <tr><td className="px-4 py-3 font-mono">align</td><td className="px-4 py-3 font-mono">start | center | end · end</td><td className="px-4 py-3">Căn menu theo trigger.</td></tr>
                <tr><td className="px-4 py-3 font-mono">side</td><td className="px-4 py-3 font-mono">top | right | bottom | left · bottom</td><td className="px-4 py-3">Vị trí ưu tiên của menu.</td></tr>
                <tr><td className="px-4 py-3 font-mono">sideOffset</td><td className="px-4 py-3 font-mono">number · 4</td><td className="px-4 py-3">Khoảng cách từ trigger tới menu.</td></tr>
                <tr><td className="px-4 py-3 font-mono">open / defaultOpen</td><td className="px-4 py-3 font-mono">boolean</td><td className="px-4 py-3">Điều khiển trạng thái hoặc đặt trạng thái mở ban đầu.</td></tr>
                <tr><td className="px-4 py-3 font-mono">onOpenChange</td><td className="px-4 py-3 font-mono">(open) =&gt; void</td><td className="px-4 py-3">Nhận thay đổi trạng thái mở.</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="mt-8 font-medium">Props của item</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><td className="px-4 py-3 font-mono">label</td><td className="px-4 py-3">Nội dung action item.</td></tr>
                <tr><td className="px-4 py-3 font-mono">onSelect</td><td className="px-4 py-3">Callback chạy khi chọn item; menu tự đóng theo hành vi Radix.</td></tr>
                <tr><td className="px-4 py-3 font-mono">icon / shortcut</td><td className="px-4 py-3">Icon trang trí và nhãn phím tắt tùy chọn.</td></tr>
                <tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3">Hiển thị item nhưng không cho chọn.</td></tr>
                <tr><td className="px-4 py-3 font-mono">variant</td><td className="px-4 py-3">`default` hoặc `destructive` để nhấn mạnh hành động xóa.</td></tr>
                <tr><td className="px-4 py-3 font-mono">type: "separator"</td><td className="px-4 py-3">Chèn đường phân cách giữa các nhóm hành động.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Menu hỗ trợ điều hướng bàn phím, đóng bằng Escape và đưa focus về trigger khi đóng. Navigation Menu và submenu không thuộc component này.</p>
        </section>
        <CodeExamples examples={[
          { title: "Menu có icon, shortcut và hành động nguy hiểm", description: "Nhóm các hành động liên quan và tách riêng mục phá hủy.", code: `const items: DropdownMenuItem[] = [\n  { label: "Chỉnh sửa", icon: <Pencil />, shortcut: "⌘E", onSelect: handleEdit },\n  { label: "Nhân bản", icon: <Copy />, onSelect: handleDuplicate },\n  { type: "separator" },\n  { label: "Xóa", variant: "destructive", onSelect: handleDelete },\n]\n\n<DropdownMenu trigger={<Button variant="outline">Tác vụ</Button>} items={items} />` },
          { title: "Điều khiển trạng thái mở", description: "Dùng open/onOpenChange khi menu cần đồng bộ với một luồng UI khác.", code: `<DropdownMenu\n  trigger={<Button variant="ghost" aria-label="Tùy chọn">•••</Button>}\n  items={items}\n  open={menuOpen}\n  onOpenChange={setMenuOpen}\n  align="end"\n  sideOffset={6}\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default DropdownMenuDetail
