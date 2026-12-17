import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Input } from "@/components/ui/input"
import { CodeExamples } from "@/components/dev/code-examples"

const inputTypes = ["text", "email", "search", "url", "number"] as const

function InputDetail() {
  const [type, setType] = useState<(typeof inputTypes)[number]>("text")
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
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Input</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Input</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Trường nhập một dòng. Có thể dùng độc lập với native props hoặc truyền label, description và error để dựng trọn field.</p>

        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="playground-heading" className="font-medium">Playground</h2>
            <span className="text-xs text-muted-foreground">Thử type và trạng thái</span>
          </div>
          <div className="grid md:grid-cols-[1fr_260px]">
            <div className="flex min-h-60 items-center justify-center border-b border-border bg-muted/20 p-8 md:border-b-0 md:border-r">
              <div className="w-full max-w-sm">
                <Input
                  label="Tài khoản"
                  type={type}
                  placeholder={type === "email" ? "ten@example.com" : "Nhập nội dung"}
                  description="Bạn có thể tuỳ chỉnh nội dung trợ giúp."
                  error={showError ? "Vui lòng kiểm tra lại thông tin." : undefined}
                  disabled={disabled}
                  required
                />
              </div>
            </div>
            <div className="grid content-center gap-4 p-5">
              <label className="grid gap-1.5 text-sm font-medium">
                Type
                <select value={type} onChange={(event) => setType(event.target.value as (typeof inputTypes)[number])} className="h-9 cursor-pointer rounded-md border border-input bg-background px-2.5 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {inputTypes.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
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

        <section aria-labelledby="types-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="types-heading" className="text-xl font-semibold tracking-tight">Common types</h2>
            <p className="mt-1 text-sm text-muted-foreground">`type` được chuyển thẳng tới input HTML, nên các type native khác vẫn dùng được.</p>
          </div>
          <div className="grid gap-5 rounded-xl border border-border p-5 sm:grid-cols-2">
            <Input type="text" label="Tên hiển thị" placeholder="Nguyễn An" />
            <Input type="email" label="Email" placeholder="ten@example.com" />
            <Input type="search" label="Tìm kiếm" placeholder="Tìm theo tên..." />
            <Input type="url" label="Website" placeholder="https://example.com" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Với nút hiện/ẩn tích hợp, dùng <Link to="/dev/components/password-input" className="font-medium text-foreground underline underline-offset-4">PasswordInput</Link>.</p>
        </section>

        <section aria-labelledby="number-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="number-heading" className="text-xl font-semibold tracking-tight">Number input</h2>
            <p className="mt-1 text-sm text-muted-foreground">Dùng native min, max và step khi nhập số lượng hoặc giá trị.</p>
          </div>
          <div className="grid gap-5 rounded-xl border border-border p-5 sm:grid-cols-2">
            <Input type="number" label="Số lượng" min={1} max={99} step={1} defaultValue={1} />
            <Input type="number" label="Giá trị thập phân" min={0} step="any" placeholder="Nhập số" />
          </div>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">`type="number"` có semantics spinbutton. Với mã bưu chính hoặc mã định danh chỉ gồm chữ số, dùng `type="text" inputMode="numeric"` để giữ số 0 ở đầu.</p>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
            <p className="mt-1 text-sm text-muted-foreground">Truyền props native của input cùng các props tiện dụng của dự án.</p>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`import { Input } from "@/components/ui/input"

<Input
  label="Email"
  type="email"
  placeholder="ten@example.com"
  description="Dùng email công việc"
  error={emailError}
  required
/>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2>
            <p className="mt-1 text-sm text-muted-foreground">Nhận toàn bộ props HTML của input, cộng ba props tiện dụng.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-muted/50 text-xs text-muted-foreground"><tr><th scope="col" className="px-4 py-3 font-medium">Prop</th><th scope="col" className="px-4 py-3 font-medium">Type</th><th scope="col" className="px-4 py-3 font-medium">Mặc định</th><th scope="col" className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">label</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Nhãn được nối với input qua id.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">description</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Mô tả được thêm vào accessible description.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">error</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Hiện lỗi, đánh dấu invalid và nối với input.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">type</th><td className="px-4 py-3 text-muted-foreground">HTML input type</td><td className="px-4 py-3 font-mono">text</td><td className="px-4 py-3 text-muted-foreground">Các kiểu nhập native như email, search, number. Dùng PasswordInput để có nút hiện/ẩn.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="mt-10 rounded-xl border border-border bg-muted/20 p-5">
          <h2 className="font-medium">Accessibility</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Label là tuỳ chọn trong component, nhưng mỗi input cần có accessible name; nếu không truyền `label`, hãy cung cấp `aria-label` hoặc nối một label bên ngoài.</li>
            <li>Khi truyền `error`, component tự đặt `aria-invalid` và liên kết thông báo lỗi. `description` và `error` vẫn giữ các ID được truyền qua `aria-describedby`.</li>
            <li>Dùng `required` native; dấu * chỉ là chỉ báo trực quan và được ẩn với screen reader.</li>
          </ul>
        </aside>
        <CodeExamples examples={[
          { title: "Form có kiểm tra lỗi", description: "Kết hợp state, error và required; giữ thông báo ngay cạnh trường nhập.", code: `const [email, setEmail] = useState("")\nconst emailError = email && !email.includes("@") ? "Email chưa hợp lệ." : undefined\n\n<Input\n  label="Email công việc"\n  type="email"\n  autoComplete="email"\n  value={email}\n  onChange={(event) => setEmail(event.target.value)}\n  error={emailError}\n  required\n/>` },
          { title: "Nhập mã số giữ số 0 đầu", description: "Dùng text với inputMode numeric cho mã định danh thay vì spinbutton.", code: `<Input\n  label="Mã bưu chính"\n  type="text"\n  inputMode="numeric"\n  autoComplete="postal-code"\n  maxLength={10}\n  placeholder="00100"\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default InputDetail
