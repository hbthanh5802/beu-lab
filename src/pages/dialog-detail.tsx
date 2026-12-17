import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CodeExamples } from "@/components/dev/code-examples"
import { Dialog, DialogClose } from "@/components/ui/dialog"

function DialogDetail() {
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)

  const saveProfile = () => {
    setSaved(true)
    setOpen(false)
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Dialog</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Dialog</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Modal cho nội dung cần tương tác như chỉnh sửa hồ sơ, nhập thông tin hoặc xem chi tiết.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-4 bg-muted/20 p-8">
            <Dialog
              open={open}
              onOpenChange={setOpen}
              trigger={<Button variant="outline">Chỉnh sửa hồ sơ</Button>}
              title="Chỉnh sửa hồ sơ"
              description="Cập nhật thông tin hiển thị của bạn. Thay đổi chỉ được lưu sau khi chọn Lưu."
              actions={<><DialogClose asChild><Button variant="outline">Hủy</Button></DialogClose><Button onClick={saveProfile}>Lưu thay đổi</Button></>}
            >
              <Input label="Tên hiển thị" defaultValue="Linh Nguyễn" />
            </Dialog>
            <p className="text-sm text-muted-foreground" aria-live="polite">{saved ? "Hồ sơ đã được lưu." : "Dialog đang đóng."}</p>
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Dialog chứa form", description: "Khai báo nội dung, tiêu đề và các nút ngay trên một component.", code: `import { Dialog, DialogClose } from "@/components/ui/dialog"

<Dialog
  trigger={<Button variant="outline">Chỉnh sửa hồ sơ</Button>}
  title="Chỉnh sửa hồ sơ"
  description="Cập nhật thông tin của bạn."
  actions={
    <>
      <DialogClose asChild><Button variant="outline">Hủy</Button></DialogClose>
      <Button onClick={saveProfile}>Lưu thay đổi</Button>
    </>
  }
>
  <Input label="Tên hiển thị" name="displayName" />
</Dialog>` },
          { title: "Điều khiển trạng thái và nút đóng", description: "Dùng open/onOpenChange khi cha cần kiểm soát dialog; đặt closable=false để ẩn nút X.", code: `const [open, setOpen] = useState(false)

<Dialog
  open={open}
  onOpenChange={setOpen}
  title="Chi tiết yêu cầu"
  description="Xem lại thông tin trước khi tiếp tục."
  closable={false}
  actions={<Button onClick={() => setOpen(false)}>Đóng</Button>}
>
  <RequestDetails />
</Dialog>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">trigger</td><td className="px-4 py-3 font-mono">ReactElement · tùy chọn</td><td className="px-4 py-3">Phần tử mở dialog; bỏ qua nếu mở bằng trạng thái điều khiển.</td></tr>
            <tr><td className="px-4 py-3 font-mono">title</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Tiêu đề truy cập của dialog.</td></tr>
            <tr><td className="px-4 py-3 font-mono">description</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Mô tả ngắn bên dưới tiêu đề.</td></tr>
            <tr><td className="px-4 py-3 font-mono">children</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Nội dung chính, chẳng hạn form hoặc chi tiết.</td></tr>
            <tr><td className="px-4 py-3 font-mono">actions</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Các nút hoặc điều khiển tùy chỉnh ở footer.</td></tr>
            <tr><td className="px-4 py-3 font-mono">closable</td><td className="px-4 py-3 font-mono">boolean · true</td><td className="px-4 py-3">Hiện hoặc ẩn nút X; Escape vẫn đóng dialog.</td></tr>
            <tr><td className="px-4 py-3 font-mono">open / defaultOpen / onOpenChange</td><td className="px-4 py-3 font-mono">Radix Root props</td><td className="px-4 py-3">Điều khiển trạng thái mở/đóng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung nội dung dialog.</td></tr>
            <tr><td className="px-4 py-3 font-mono">DialogClose</td><td className="px-4 py-3 font-mono">Radix Close props</td><td className="px-4 py-3">Bọc một nút tùy chỉnh trong actions để đóng dialog.</td></tr>
          </tbody></table></div>
        </section>
      </div>
    </main>
  )
}

export default DialogDetail
