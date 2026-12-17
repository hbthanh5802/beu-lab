import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Collapsible } from "@/components/ui/collapsible"
import { CodeExamples } from "@/components/dev/code-examples"

function CollapsibleDetail() {
  const [open, setOpen] = useState(false)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Collapsible</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Collapsible</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Ẩn hoặc hiện một vùng nội dung qua một trigger. Dùng khi chỉ có một phần nội dung cần thu gọn.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-5 bg-muted/20 p-6 sm:grid-cols-[1fr_220px]">
            <div className="flex min-h-48 items-center rounded-lg border border-dashed border-border p-5">
              <Collapsible
                title="Thông tin giao hàng"
                open={open}
                onOpenChange={setOpen}
              >
                <p>Đơn hàng được giao miễn phí trong 3–5 ngày làm việc. Bạn sẽ nhận được mã theo dõi sau khi đơn hàng được gửi đi.</p>
              </Collapsible>
            </div>
            <div className="flex flex-col justify-center gap-3">
              <p className="text-sm text-muted-foreground" aria-live="polite">Trạng thái: {open ? "đang mở" : "đang đóng"}</p>
              <Button variant="outline" onClick={() => setOpen((value) => !value)}>Đổi trạng thái từ bên ngoài</Button>
            </div>
          </div>
        </section>
        <section aria-labelledby="usage-heading" className="mt-14">
          <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Dùng `defaultOpen` cho trạng thái ban đầu hoặc `open` và `onOpenChange` khi component cha cần điều khiển.</p>
        </section>
        <CodeExamples examples={[
          { title: "Mở đóng nội dung", description: "Dùng uncontrolled state khi không cần đồng bộ trạng thái với component khác.", code: `import { Collapsible } from "@/components/ui/collapsible"

<Collapsible title="Chi tiết đơn hàng">
  <OrderDetails />
</Collapsible>` },
          { title: "Controlled và mở sẵn", description: "Gắn state của component cha khi một hành động bên ngoài cũng cần mở hoặc đóng nội dung.", code: `const [open, setOpen] = useState(true)

<Collapsible
  title="Thông tin giao hàng"
  open={open}
  onOpenChange={setOpen}
  disabled={isLoading}
>
  <ShippingDetails />
</Collapsible>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[620px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">title</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Nhãn trigger hiển thị và được đọc bằng screen reader.</td></tr>
            <tr><td className="px-4 py-3 font-mono">children</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Nội dung được ẩn hoặc hiện.</td></tr>
            <tr><td className="px-4 py-3 font-mono">open / defaultOpen</td><td className="px-4 py-3 font-mono">boolean · false</td><td className="px-4 py-3">Trạng thái controlled hoặc trạng thái ban đầu.</td></tr>
            <tr><td className="px-4 py-3 font-mono">onOpenChange</td><td className="px-4 py-3 font-mono">(open: boolean) =&gt; void</td><td className="px-4 py-3">Nhận trạng thái mới khi trigger được nhấn.</td></tr>
            <tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3 font-mono">boolean · false</td><td className="px-4 py-3">Vô hiệu hóa trigger.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung ngoài.</td></tr>
          </tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Trigger hỗ trợ bàn phím và thông báo trạng thái mở/đóng qua `aria-expanded`. Dùng Accordion khi cần nhóm nhiều vùng nội dung.</p>
        </section>
      </div>
    </main>
  )
}

export default CollapsibleDetail
