import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { PasswordInput } from "@/components/ui/password-input"
import { CodeExamples } from "@/components/dev/code-examples"

function PasswordInputDetail() {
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
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Password Input</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Password Input</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Input mật khẩu được che mặc định, có nút hiện/ẩn và vẫn giữ các props native như autocomplete, required, disabled và validation.</p>

        <section aria-labelledby="preview-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="preview-heading" className="font-medium">Preview</h2>
            <span className="text-xs text-muted-foreground">Thử nút hiện/ẩn bằng chuột hoặc bàn phím</span>
          </div>
          <div className="grid gap-6 bg-muted/20 p-6 sm:p-10 md:grid-cols-2">
            <PasswordInput
              label="Mật khẩu hiện tại"
              autoComplete="current-password"
              placeholder="Nhập mật khẩu"
              description="Dùng mật khẩu bạn đang sử dụng."
              defaultValue="beulab-example"
            />
            <PasswordInput
              label="Mật khẩu mới"
              autoComplete="new-password"
              placeholder="Tối thiểu 12 ký tự"
              error="Mật khẩu chưa đáp ứng yêu cầu."
            />
          </div>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
            <p className="mt-1 text-sm text-muted-foreground">Không cần tự quản lý type hoặc trạng thái hiện/ẩn.</p>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-border bg-muted/30 p-5 text-sm leading-6"><code>{`import { PasswordInput } from "@/components/ui/password-input"

<PasswordInput
  label="Mật khẩu"
  autoComplete="current-password"
  description="Dùng mật khẩu bạn đang sử dụng"
  error={passwordError}
/>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <div className="mb-5">
            <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props</h2>
            <p className="mt-1 text-sm text-muted-foreground">Nhận props HTML của input ngoại trừ `type`; loại input luôn được quản lý bởi component.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-muted/50 text-xs text-muted-foreground"><tr><th scope="col" className="px-4 py-3 font-medium">Prop</th><th scope="col" className="px-4 py-3 font-medium">Type</th><th scope="col" className="px-4 py-3 font-medium">Mặc định</th><th scope="col" className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">label</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Nhãn được nối với input.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">description</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Nội dung trợ giúp được nối qua aria-describedby.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">error</th><td className="px-4 py-3 text-muted-foreground">ReactNode</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Hiện lỗi và đánh dấu input invalid.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">autoComplete</th><td className="px-4 py-3 text-muted-foreground">HTML autocomplete</td><td className="px-4 py-3 font-mono">—</td><td className="px-4 py-3 text-muted-foreground">Chọn current-password hoặc new-password theo ngữ cảnh.</td></tr>
                <tr><th scope="row" className="px-4 py-3 font-mono font-medium">type</th><td className="px-4 py-3 text-muted-foreground">Không nhận</td><td className="px-4 py-3 font-mono">password / text</td><td className="px-4 py-3 text-muted-foreground">Component tự đổi type theo trạng thái ẩn/hiện.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="mt-10 rounded-xl border border-border bg-muted/20 p-5">
          <h2 className="font-medium">Accessibility & security</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Nút toggle có tên truy cập ổn định và dùng `aria-pressed` để thông báo mật khẩu đang hiện hay được che.</li>
            <li>Toggle là `type="button"`, nên không submit form; bị disable cùng field khi `disabled` được bật.</li>
            <li>Component không chặn paste hay ghi đè `autoComplete`; tiếp tục dùng password manager và đặt `current-password`/`new-password` theo luồng.</li>
          </ul>
        </aside>
        <CodeExamples examples={[
          { title: "Đăng nhập", description: "Dùng autocomplete hiện có để hỗ trợ trình quản lý mật khẩu và gắn lỗi xác thực.", code: `<PasswordInput\n  label="Mật khẩu"\n  name="password"\n  autoComplete="current-password"\n  value={password}\n  onChange={(event) => setPassword(event.target.value)}\n  error={loginError}\n  required\n/>` },
          { title: "Tạo mật khẩu mới", description: "Dùng new-password và đặt giới hạn theo chính sách của sản phẩm.", code: `<PasswordInput\n  label="Mật khẩu mới"\n  name="newPassword"\n  autoComplete="new-password"\n  minLength={12}\n  description="Tối thiểu 12 ký tự."\n  required\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default PasswordInputDetail
