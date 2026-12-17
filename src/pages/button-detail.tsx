import { useState } from "react"
import { ArrowLeft, Plus } from "lucide-react"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"

const variants = ["default", "secondary", "outline", "ghost", "destructive", "link"] as const
const sizes = ["xs", "sm", "default", "lg"] as const
const iconSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const
const playgroundSizes = [...sizes, ...iconSizes] as const

function ButtonDetail() {
  const [variant, setVariant] = useState<(typeof variants)[number]>("default")
  const [size, setSize] = useState<(typeof playgroundSizes)[number]>("default")
  const [disabled, setDisabled] = useState(false)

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
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Button</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Button</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
          Nút kích hoạt hành động. Dùng variant để thể hiện mức độ ưu tiên và size để phù hợp với không gian của hành động.
        </p>

        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="playground-heading" className="font-medium">Playground</h2>
            <span className="text-xs text-muted-foreground">Thử các props trực tiếp</span>
          </div>
          <div className="grid md:grid-cols-[1fr_260px]">
            <div className="flex min-h-52 items-center justify-center border-b border-border bg-muted/20 p-8 md:border-b-0 md:border-r">
              <Button variant={variant} size={size} disabled={disabled} aria-label={size.startsWith("icon") ? "Tạo mới" : undefined}>
                <Plus aria-hidden="true" />{size.startsWith("icon") ? null : " Tạo mới"}
              </Button>
            </div>
            <div className="grid content-center gap-4 p-5">
              <label className="grid gap-1.5 text-sm font-medium">
                Variant
                <select value={variant} onChange={(event) => setVariant(event.target.value as (typeof variants)[number])} className="h-9 cursor-pointer rounded-md border border-input bg-background px-2.5 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {variants.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-medium">
                Size
                <select value={size} onChange={(event) => setSize(event.target.value as (typeof playgroundSizes)[number])} className="h-9 cursor-pointer rounded-md border border-input bg-background px-2.5 font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  {playgroundSizes.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
              <label className="flex min-h-9 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} className="size-4 cursor-pointer accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                Disabled
              </label>
            </div>
          </div>
        </section>

        <section aria-labelledby="variants-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="variants-heading" className="text-xl font-semibold tracking-tight">Variants</h2>
            <p className="mt-1 text-sm text-muted-foreground">Chọn kiểu theo ngữ nghĩa của hành động.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {variants.map((item) => (
              <div key={item} className="flex min-h-28 items-center justify-between gap-4 rounded-xl border border-border p-5">
                <span className="text-xs text-muted-foreground">{item}</span>
                <Button type="button" variant={item}>Button</Button>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="sizes-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="sizes-heading" className="text-xl font-semibold tracking-tight">Sizes</h2>
            <p className="mt-1 text-sm text-muted-foreground">Bốn size nội dung và bốn size dành cho nút chỉ có icon.</p>
          </div>
          <div className="rounded-xl border border-border">
            <div className="grid gap-5 border-b border-border p-5 sm:grid-cols-[120px_1fr] sm:items-center">
              <span className="text-sm font-medium">Text</span>
              <div className="flex flex-wrap items-center gap-3">{sizes.map((item) => <Button key={item} type="button" size={item}>{item}</Button>)}</div>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-[120px_1fr] sm:items-center">
              <span className="text-sm font-medium">Icon only</span>
              <div className="flex flex-wrap items-center gap-3">{iconSizes.map((item) => <Button key={item} type="button" size={item} variant="outline" aria-label={`Thêm mới (${item})`}><Plus aria-hidden="true" /></Button>)}</div>
            </div>
          </div>
        </section>

        <section aria-labelledby="states-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="states-heading" className="text-xl font-semibold tracking-tight">States</h2>
            <p className="mt-1 text-sm text-muted-foreground">Thử hover, dùng Tab để thấy focus-visible, hoặc nhấn giữ nút để thấy active.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex min-h-32 flex-col justify-between gap-5 rounded-xl border border-border p-5">
              <span className="text-xs font-medium text-muted-foreground">Default · hover · focus-visible · active</span>
              <Button type="button">Tương tác thử</Button>
            </div>
            <div className="flex min-h-32 flex-col justify-between gap-5 rounded-xl border border-border p-5">
              <span className="text-xs font-medium text-muted-foreground">Disabled</span>
              <Button type="button" disabled>Không khả dụng</Button>
            </div>
            <div className="flex min-h-32 flex-col justify-between gap-5 rounded-xl border border-border p-5">
              <span className="text-xs font-medium text-muted-foreground">Expanded · trigger trạng thái mở</span>
              <Button type="button" variant="outline" aria-expanded="true">Menu đang mở</Button>
            </div>
            <div className="flex min-h-32 flex-col justify-between gap-5 rounded-xl border border-border p-5">
              <span className="text-xs font-medium text-muted-foreground">Invalid styling · aria-invalid</span>
              <Button type="button" aria-invalid="true">Có lỗi liên quan</Button>
            </div>
            <div className="flex min-h-32 flex-col justify-between gap-5 rounded-xl border border-border p-5">
              <span className="text-xs font-medium text-muted-foreground">Loading · kết hợp disabled</span>
              <Button type="button" isLoading>Đang lưu</Button>
            </div>
          </div>
          <div className="mt-4 rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground">
            <p><span className="font-medium text-foreground">Lưu ý:</span> `isLoading` tự khoá tương tác của Button. `aria-invalid` chỉ nên dùng khi ngữ nghĩa của hành động thực sự không hợp lệ; lỗi nhập liệu thường nên gắn trạng thái invalid lên trường nhập liên quan.</p>
          </div>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
            <p className="mt-1 text-sm text-muted-foreground">Import component và chọn variant, size bằng props.</p>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`import { Button } from "@/components/ui/button"

<Button variant="default" size="default" type="button">
  Tạo mới
</Button>`}</code></pre>
          <p className="mt-3 text-sm text-muted-foreground">Dùng <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">asChild</code> để áp dụng style Button lên một phần tử con, ví dụ link:</p>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`<Button asChild variant="link">
  <a href="/docs">Xem tài liệu</a>
</Button>`}</code></pre>
          <p className="mt-5 text-sm text-muted-foreground">Bật trạng thái loading bằng một prop. Component tự hiển thị spinner, đặt <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">aria-busy</code> và khoá nút trong lúc xử lý:</p>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`<Button type="button" isLoading>
  Đang lưu
</Button>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2>
            <p className="mt-1 text-sm text-muted-foreground">Button nhận các props HTML chuẩn của button cùng các tuỳ chọn sau.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead className="bg-muted/50 text-xs text-muted-foreground"><tr><th scope="col" className="px-4 py-3 font-medium">Prop</th><th scope="col" className="px-4 py-3 font-medium">Giá trị</th><th scope="col" className="px-4 py-3 font-medium">Mặc định</th><th scope="col" className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">variant</th><td className="px-4 py-3 text-muted-foreground">default | secondary | outline | ghost | destructive | link</td><td className="px-4 py-3 font-mono">default</td><td className="px-4 py-3 text-muted-foreground">Kiểu hiển thị của nút.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">size</th><td className="px-4 py-3 text-muted-foreground">default | xs | sm | lg | icon | icon-xs | icon-sm | icon-lg</td><td className="px-4 py-3 font-mono">default</td><td className="px-4 py-3 text-muted-foreground">Kích thước của nút.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">isLoading</th><td className="px-4 py-3 text-muted-foreground">boolean</td><td className="px-4 py-3 font-mono">false</td><td className="px-4 py-3 text-muted-foreground">Hiện spinner, đặt aria-busy và tự disable nút.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">asChild</th><td className="px-4 py-3 text-muted-foreground">boolean</td><td className="px-4 py-3 font-mono">false</td><td className="px-4 py-3 text-muted-foreground">Dùng phần tử con làm phần tử gốc và áp dụng props, styles của Button lên nó.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="mt-10 rounded-xl border border-border bg-muted/20 p-5">
          <h2 className="font-medium">Accessibility & usage</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Nút chỉ có icon cần accessible name, ví dụ <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">aria-label="Thêm mới"</code>.</li>
            <li>Trong form, đặt <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">type="button"</code> cho hành động không submit; mặc định HTML của button trong form là submit.</li>
            <li>Dùng <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">disabled</code> cho trạng thái không khả dụng; <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">isLoading</code> cũng tự khoá tương tác. Không kết hợp <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">asChild</code> với <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">isLoading</code> vì link không hỗ trợ disabled native.</li>
          </ul>
        </aside>
      </div>
    </main>
  )
}

export default ButtonDetail
