import { useState } from "react"
import { ArrowLeft, SlidersHorizontal } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverClose } from "@/components/ui/popover"
import { Select } from "@/components/ui/select"
import { CodeExamples } from "@/components/dev/code-examples"

const sides = ["top", "right", "bottom", "left"] as const
const alignments = ["start", "center", "end"] as const

function PopoverDetail() {
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState<(typeof sides)[number]>("bottom")
  const [align, setAlign] = useState<(typeof alignments)[number]>("start")
  const [unreadOnly, setUnreadOnly] = useState(false)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Popover</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Popover</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Nội dung nổi gắn với một trigger, phù hợp cho bộ lọc, tùy chọn nhanh hoặc thông tin bổ sung.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-6 bg-muted/20 p-6 sm:grid-cols-[1fr_260px]">
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border p-6">
              <Popover
                open={open}
                onOpenChange={setOpen}
                trigger={<Button variant="outline"><SlidersHorizontal aria-hidden="true" /> Bộ lọc</Button>}
                title="Lọc thông báo"
                description="Chọn thông báo muốn hiển thị."
                side={side}
                align={align}
                sideOffset={8}
              >
                <div className="grid gap-4">
                  <Checkbox label="Chỉ hiện thông báo chưa đọc" checked={unreadOnly} onCheckedChange={(checked) => setUnreadOnly(checked === true)} />
                  <div className="flex justify-end gap-2 border-t border-border pt-3">
                    <Button size="sm" variant="ghost" onClick={() => setUnreadOnly(false)}>Xóa lọc</Button>
                    <PopoverClose asChild><Button size="sm">Áp dụng</Button></PopoverClose>
                  </div>
                </div>
              </Popover>
              <p className="text-sm text-muted-foreground" aria-live="polite">{unreadOnly ? "Đang lọc thông báo chưa đọc." : "Đang hiển thị mọi thông báo."}</p>
            </div>
            <div className="grid content-center gap-4">
              <Select label="Vị trí" options={sides.map((item) => ({ value: item, label: item }))} value={side} onValueChange={(value) => setSide(value as (typeof sides)[number])} />
              <Select label="Căn lề" options={alignments.map((item) => ({ value: item, label: item }))} value={align} onValueChange={(value) => setAlign(value as (typeof alignments)[number])} />
            </div>
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Popover bộ lọc", description: "Đặt một nhóm tùy chọn nhỏ cạnh nút kích hoạt và dùng PopoverClose cho action đóng panel.", code: `import { Popover, PopoverClose } from "@/components/ui/popover"

<Popover
  trigger={<Button variant="outline">Bộ lọc</Button>}
  title="Lọc thông báo"
  description="Chọn thông báo muốn hiển thị."
  side="bottom"
  align="start"
>
  <Checkbox label="Chỉ hiện thông báo chưa đọc" checked={unreadOnly} onCheckedChange={setUnreadOnly} />
  <div className="mt-4 flex justify-end">
    <PopoverClose asChild><Button>Áp dụng</Button></PopoverClose>
  </div>
</Popover>` },
          { title: "Controlled và đổi vị trí", description: "Dùng trạng thái controlled khi nội dung hoặc trigger bên ngoài cần đồng bộ với popover.", code: `const [open, setOpen] = useState(false)

<Popover
  trigger={<Button aria-expanded={open}>Tùy chọn</Button>}
  open={open}
  onOpenChange={setOpen}
  side="right"
  align="start"
  sideOffset={8}
>
  <QuickSettings />
</Popover>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">trigger</td><td className="px-4 py-3 font-mono">ReactElement · bắt buộc</td><td className="px-4 py-3">Phần tử neo và mở Popover.</td></tr>
            <tr><td className="px-4 py-3 font-mono">title / description</td><td className="px-4 py-3 font-mono">ReactNode · tùy chọn</td><td className="px-4 py-3">Header có semantics truy cập; có thể bỏ khi nội dung tự có tên.</td></tr>
            <tr><td className="px-4 py-3 font-mono">children</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Nội dung tùy chỉnh như bộ lọc hoặc cài đặt nhanh.</td></tr>
            <tr><td className="px-4 py-3 font-mono">side</td><td className="px-4 py-3 font-mono">`bottom` · mặc định</td><td className="px-4 py-3">Vị trí tương đối với trigger; Radix tự tránh tràn viewport.</td></tr>
            <tr><td className="px-4 py-3 font-mono">align</td><td className="px-4 py-3 font-mono">`center` · mặc định</td><td className="px-4 py-3">Căn `start`, `center` hoặc `end` theo trigger.</td></tr>
            <tr><td className="px-4 py-3 font-mono">sideOffset</td><td className="px-4 py-3 font-mono">number · 4</td><td className="px-4 py-3">Khoảng cách tính bằng px giữa panel và trigger.</td></tr>
            <tr><td className="px-4 py-3 font-mono">open / defaultOpen / onOpenChange</td><td className="px-4 py-3 font-mono">Radix Root props</td><td className="px-4 py-3">Điều khiển trạng thái mở/đóng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung Popover.</td></tr>
            <tr><td className="px-4 py-3 font-mono">PopoverClose</td><td className="px-4 py-3 font-mono">Radix Close props</td><td className="px-4 py-3">Bọc nút tùy chỉnh để đóng Popover sau khi hoàn tất.</td></tr>
          </tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Popover không khóa tương tác nền; Escape hoặc click ngoài sẽ đóng và trả focus về trigger.</p>
        </section>
      </div>
    </main>
  )
}

export default PopoverDetail
