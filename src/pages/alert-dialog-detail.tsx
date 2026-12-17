import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { CodeExamples } from "@/components/dev/code-examples"
import { toast } from "@/components/ui/sonner-toast"
import { AlertDialog } from "@/components/ui/alert-dialog"

function AlertDialogDetail() {
  const [deleted, setDeleted] = useState(false)

  const deleteProject = () => {
    setDeleted(true)
    toast.success("Đã xóa dự án", { description: "Dự án mẫu đã được xóa." })
  }

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Alert Dialog</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Alert Dialog</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Yêu cầu người dùng xác nhận hoặc hủy trước khi tiếp tục một hành động quan trọng.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-4 bg-muted/20 p-8">
            <AlertDialog
              trigger={<Button variant="destructive" disabled={deleted}>Xóa dự án</Button>}
              title="Xóa dự án này?"
              description="Dự án và dữ liệu liên quan sẽ bị xóa. Hành động này không thể hoàn tác."
              confirmLabel="Xóa dự án"
              cancelLabel="Giữ lại"
              onConfirm={deleteProject}
            />
            <p className="text-sm text-muted-foreground" aria-live="polite">{deleted ? "Dự án mẫu đã được xóa." : "Dự án mẫu đang tồn tại."}</p>
            <Button size="sm" variant="outline" disabled={!deleted} onClick={() => setDeleted(false)}>Đặt lại ví dụ</Button>
          </div>
        </section>
        <CodeExamples examples={[
          { title: "Xác nhận xóa", description: "Nêu rõ hệ quả, cung cấp lựa chọn hủy và đặt callback cho hành động xác nhận.", code: `import { AlertDialog } from "@/components/ui/alert-dialog"

<AlertDialog
  trigger={<Button variant="destructive">Xóa dự án</Button>}
  title="Xóa dự án này?"
  description="Hành động này không thể hoàn tác."
  confirmLabel="Xóa dự án"
  cancelLabel="Giữ lại"
  onConfirm={deleteProject}
/>` },
          { title: "Tác vụ bất đồng bộ với Sonner", description: "Alert Dialog đóng sau khi xác nhận; Sonner theo dõi trạng thái request.", code: `const deleteProject = (projectId: string) =>
  fetch("/api/projects/" + projectId, { method: "DELETE" })
    .then((response) => {
      if (!response.ok) throw new Error("Delete failed")
    })

<AlertDialog
  trigger={<Button variant="destructive">Xóa dự án</Button>}
  title="Xóa dự án này?"
  description="Bạn không thể hoàn tác hành động này."
  confirmLabel="Xóa"
  onConfirm={() => toast.promise(deleteProject(projectId), {
    loading: "Đang xóa dự án...",
    success: "Đã xóa dự án",
    error: "Không thể xóa dự án",
  })}
/>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">trigger</td><td className="px-4 py-3 font-mono">ReactElement · tùy chọn</td><td className="px-4 py-3">Phần tử mở hộp xác nhận.</td></tr>
            <tr><td className="px-4 py-3 font-mono">title / description</td><td className="px-4 py-3 font-mono">ReactNode · bắt buộc</td><td className="px-4 py-3">Nêu hành động và hệ quả để người dùng cân nhắc.</td></tr>
            <tr><td className="px-4 py-3 font-mono">children</td><td className="px-4 py-3 font-mono">ReactNode</td><td className="px-4 py-3">Nội dung bổ sung tùy chọn.</td></tr>
            <tr><td className="px-4 py-3 font-mono">confirmLabel / cancelLabel</td><td className="px-4 py-3 font-mono">string · “Xác nhận” / “Hủy”</td><td className="px-4 py-3">Nhãn cho hai nút có sẵn.</td></tr>
            <tr><td className="px-4 py-3 font-mono">confirmVariant</td><td className="px-4 py-3 font-mono">Button variant · destructive</td><td className="px-4 py-3">Kiểu hiển thị của nút xác nhận.</td></tr>
            <tr><td className="px-4 py-3 font-mono">onConfirm</td><td className="px-4 py-3 font-mono">() =&gt; void · bắt buộc</td><td className="px-4 py-3">Callback khi xác nhận; có thể gọi tác vụ async và toast.promise.</td></tr>
            <tr><td className="px-4 py-3 font-mono">open / defaultOpen / onOpenChange</td><td className="px-4 py-3 font-mono">Radix Root props</td><td className="px-4 py-3">Điều khiển trạng thái hộp xác nhận.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung nội dung hộp xác nhận.</td></tr>
          </tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Alert Dialog không đóng khi bấm bên ngoài; Escape vẫn cho phép hủy và khôi phục focus về trigger.</p>
        </section>
      </div>
    </main>
  )
}

export default AlertDialogDetail
