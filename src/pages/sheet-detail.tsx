import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { CodeExamples } from "@/components/dev/code-examples"
import { Sheet, SheetClose, type SheetSide } from "@/components/ui/sheet"

const sides: SheetSide[] = ["right", "left", "top", "bottom"]

function SheetDetail() {
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState<SheetSide>("right")
  const [saved, setSaved] = useState(false)

  const saveProfile = () => {
    setSaved(true)
    setOpen(false)
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Sheet</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Sheet</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Panel trượt từ cạnh màn hình cho form hoặc nội dung cần nhiều chỗ hơn một popover.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-6 bg-muted/20 p-6 sm:grid-cols-[1fr_260px]">
            <div className="flex min-h-60 flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border p-6">
              <Sheet
                open={open}
                onOpenChange={setOpen}
                trigger={<Button variant="outline">Chỉnh sửa hồ sơ</Button>}
                title="Chỉnh sửa hồ sơ"
                description="Cập nhật thông tin cá nhân của bạn."
                side={side}
                actions={<><SheetClose asChild><Button variant="outline">Hủy</Button></SheetClose><Button onClick={saveProfile}>Lưu thay đổi</Button></>}
              >
                <div className="grid gap-4 py-2"><Input label="Tên hiển thị" defaultValue="Linh Nguyễn" /><Input label="Email" type="email" defaultValue="linh@example.com" /></div>
              </Sheet>
              <p className="text-sm text-muted-foreground" aria-live="polite">{saved ? "Hồ sơ đã được lưu." : `Sheet đang ${open ? "mở" : "đóng"}.`}</p>
            </div>
            <Select label="Vị trí panel" value={side} onValueChange={(value) => setSide(value as SheetSide)} options={sides.map((item) => ({ value: item, label: item }))} />
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Sheet chứa form", description: "Truyền tiêu đề, mô tả, nội dung và actions; Sheet tự dựng overlay, focus trap và nút đóng.", code: `import { Sheet, SheetClose } from "@/components/ui/sheet"

<Sheet
  trigger={<Button variant="outline">Chỉnh sửa hồ sơ</Button>}
  title="Chỉnh sửa hồ sơ"
  description="Cập nhật thông tin cá nhân của bạn."
  side="right"
  actions={
    <>
      <SheetClose asChild><Button variant="outline">Hủy</Button></SheetClose>
      <Button onClick={saveProfile}>Lưu thay đổi</Button>
    </>
  }
>
  <Input label="Tên hiển thị" defaultValue="Linh Nguyễn" />
</Sheet>` },
          { title: "Điều khiển trạng thái và cạnh mở", description: "Dùng controlled state khi cần đóng panel sau khi lưu hoặc thay đổi cạnh trong playground.", code: `const [open, setOpen] = useState(false)

<Sheet
  open={open}
  onOpenChange={setOpen}
  title="Chi tiết đơn hàng"
  side="bottom"
  closable={false}
>
  <OrderDetails />
</Sheet>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">trigger</td><td className="px-4 py-3 font-mono">ReactElement · tùy chọn</td><td className="px-4 py-3">Phần tử mở Sheet; bỏ qua khi mở bằng state bên ngoài.</td></tr>
            <tr><td className="px-4 py-3 font-mono">title</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Tên truy cập được Radix dùng làm tiêu đề dialog.</td></tr>
            <tr><td className="px-4 py-3 font-mono">description / children</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Mô tả và nội dung cuộn của panel.</td></tr>
            <tr><td className="px-4 py-3 font-mono">actions</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Footer tùy chỉnh; dùng `SheetClose` để đóng từ action.</td></tr>
            <tr><td className="px-4 py-3 font-mono">side</td><td className="px-4 py-3 font-mono">`right` · `left` · `top` · `bottom`</td><td className="px-4 py-3">Chọn cạnh panel trượt vào.</td></tr>
            <tr><td className="px-4 py-3 font-mono">closable</td><td className="px-4 py-3 font-mono">boolean · true</td><td className="px-4 py-3">Hiện/ẩn nút X; Escape và overlay vẫn đóng panel.</td></tr>
            <tr><td className="px-4 py-3 font-mono">open / defaultOpen / onOpenChange</td><td className="px-4 py-3 font-mono">Radix Root props</td><td className="px-4 py-3">Điều khiển trạng thái mở/đóng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung panel.</td></tr>
          </tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Sheet chặn tương tác nền như Dialog; nội dung dài cuộn bên trong panel và kích thước bị giới hạn theo viewport.</p>
        </section>
      </div>
    </main>
  )
}

export default SheetDetail
