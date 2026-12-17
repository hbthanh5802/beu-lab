import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Textarea } from "@/components/ui/textarea"
import { CodeExamples } from "@/components/dev/code-examples"

const maxLength = 240

function TextareaDetail() {
  const [value, setValue] = useState("")
  const [disabled, setDisabled] = useState(false)
  const [showError, setShowError] = useState(false)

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
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Textarea</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Textarea</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Trường nhập nhiều dòng cho nội dung dài. Có thể dùng native props hoặc truyền label, description và error để dựng trọn field.</p>

        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="playground-heading" className="font-medium">Playground</h2>
            <span className="text-xs text-muted-foreground">Hãy thử nhập nội dung</span>
          </div>
          <div className="grid md:grid-cols-[1fr_260px]">
            <div className="flex min-h-64 items-center justify-center border-b border-border bg-muted/20 p-8 md:border-b-0 md:border-r">
              <div className="w-full max-w-lg">
                <Textarea
                  label="Ghi chú"
                  placeholder="Viết thêm chi tiết..."
                  description={`${value.length}/${maxLength} ký tự`}
                  error={showError ? "Vui lòng nhập thêm thông tin." : undefined}
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  rows={4}
                  maxLength={maxLength}
                  disabled={disabled}
                />
              </div>
            </div>
            <div className="grid content-center gap-4 p-5">
              <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} className="size-4 cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                Disabled
              </label>
              <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={showError} onChange={(event) => setShowError(event.target.checked)} className="size-4 cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                Show error
              </label>
            </div>
          </div>
        </section>

        <section aria-labelledby="states-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="states-heading" className="text-xl font-semibold tracking-tight">States</h2>
            <p className="mt-1 text-sm text-muted-foreground">Các trạng thái dựa trên native disabled và validation error.</p>
          </div>
          <div className="grid gap-5 rounded-xl border border-border p-5 lg:grid-cols-2">
            <Textarea label="Mặc định" placeholder="Nhập nội dung..." rows={3} />
            <Textarea label="Disabled" placeholder="Trường bị vô hiệu hoá" rows={3} disabled />
            <Textarea label="Có lỗi" placeholder="Nhập nội dung..." error="Nội dung không được để trống." rows={3} />
          </div>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
            <p className="mt-1 text-sm text-muted-foreground">Giữ native `rows`, `maxLength`, controlled và uncontrolled usage.</p>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`import { Textarea } from "@/components/ui/textarea"

<Textarea
  label="Ghi chú"
  description="Tối đa 240 ký tự"
  error={formError}
  rows={4}
  maxLength={240}
  value={value}
  onChange={(event) => setValue(event.target.value)}
/>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2>
            <p className="mt-1 text-sm text-muted-foreground">Nhận toàn bộ props HTML của textarea, cộng ba props tiện dụng.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-muted/50 text-xs text-muted-foreground"><tr><th scope="col" className="px-4 py-3 font-medium">Prop</th><th scope="col" className="px-4 py-3 font-medium">Type</th><th scope="col" className="px-4 py-3 font-medium">Mặc định</th><th scope="col" className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">label</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Nhãn được nối với textarea qua id.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">description</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Mô tả được thêm vào accessible description.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">error</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Hiện lỗi, đánh dấu invalid và nối với textarea.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">rows</th><td className="px-4 py-3 text-muted-foreground">number</td><td className="px-4 py-3 font-mono">native</td><td className="px-4 py-3 text-muted-foreground">Chiều cao hiển thị ban đầu.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">maxLength</th><td className="px-4 py-3 text-muted-foreground">number</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Giới hạn ký tự bằng native browser behavior.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="mt-10 rounded-xl border border-border bg-muted/20 p-5">
          <h2 className="font-medium">Accessibility</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Mỗi textarea cần accessible name; truyền `label` hoặc tự nối label bên ngoài.</li>
            <li>`description` và `error` được nối qua `aria-describedby`; khi có `error`, component tự đặt `aria-invalid`.</li>
            <li>`rows`, `maxLength`, `required`, `disabled`, `value` và `onChange` giữ nguyên hành vi native.</li>
          </ul>
        </aside>
        <CodeExamples examples={[
          { title: "Controlled textarea có giới hạn", description: "Dùng onChange để cập nhật nội dung và hiển thị số ký tự còn lại.", code: `const [message, setMessage] = useState("")\nconst maxLength = 240\n\n<Textarea\n  label="Tin nhắn"\n  value={message}\n  onChange={(event) => setMessage(event.target.value)}\n  maxLength={maxLength}\n  rows={4}\n  description={maxLength - message.length + " ký tự còn lại"}\n/>` },
          { title: "Trường bắt buộc có lỗi", description: "Giữ lỗi cạnh textarea để người dùng biết cách sửa.", code: `<Textarea\n  label="Lý do yêu cầu"\n  name="reason"\n  placeholder="Mô tả ngắn gọn..."\n  error={reasonError}\n  required\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default TextareaDetail
