import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Select, type SelectOption } from "@/components/ui/select"
import { CodeExamples } from "@/components/dev/code-examples"

const roleOptions: SelectOption[] = [
  { value: "viewer", label: "Người xem" },
  { value: "editor", label: "Biên tập viên" },
  { value: "admin", label: "Quản trị viên" },
  { value: "owner", label: "Chủ sở hữu", disabled: true },
]

function SelectDetail() {
  const [role, setRole] = useState("")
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
          <Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Select</span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Select</h1>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Chọn một giá trị từ danh sách. Component hỗ trợ nhãn, mô tả, lỗi và điều khiển bằng bàn phím.</p>

        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
            <h2 id="playground-heading" className="font-medium">Playground</h2>
            <span className="text-xs text-muted-foreground">Thử lựa chọn và trạng thái lỗi</span>
          </div>
          <div className="grid md:grid-cols-[1fr_260px]">
            <div className="flex min-h-60 items-center justify-center border-b border-border bg-muted/20 p-8 md:border-b-0 md:border-r">
              <div className="w-full max-w-sm">
                <Select
                  label="Vai trò"
                  description="Chọn quyền truy cập cho thành viên."
                  placeholder="Chọn một vai trò"
                  options={roleOptions}
                  value={role}
                  onValueChange={(value) => {
                    setRole(value)
                    setShowError(false)
                  }}
                  error={showError ? "Vui lòng chọn một vai trò." : undefined}
                  required
                  name="role"
                />
              </div>
            </div>
            <div className="grid content-center gap-4 p-5">
              <p className="text-sm text-muted-foreground">Giá trị: <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">{role || "chưa chọn"}</code></p>
              <button type="button" onClick={() => setShowError(true)} className="min-h-9 cursor-pointer rounded-lg border border-border px-3 text-left text-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                Show error
              </button>
            </div>
          </div>
        </section>

        <section aria-labelledby="usage-heading" className="mt-14">
          <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Truyền danh sách options; mỗi option cần value duy nhất và label hiển thị. Có thể dùng controlled value hoặc defaultValue.</p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`const roles = [
  { value: "viewer", label: "Người xem" },
  { value: "editor", label: "Biên tập viên" },
]

<Select
  label="Vai trò"
  placeholder="Chọn một vai trò"
  options={roles}
  value={role}
  onValueChange={setRole}
/>`}</code></pre>
        </section>

        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead>
              <tbody className="divide-y divide-border">
                <tr><td className="px-4 py-3 font-mono">options</td><td className="px-4 py-3">Danh sách lựa chọn {`{ value, label, disabled? }`}.</td></tr>
                <tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3">Giá trị hiện tại hoặc giá trị ban đầu; value dạng chuỗi.</td></tr>
                <tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3">Nhận value mới khi người dùng chọn.</td></tr>
                <tr><td className="px-4 py-3 font-mono">label / description / error</td><td className="px-4 py-3">Nhãn và nội dung trợ giúp; error tự liên kết với Select.</td></tr>
                <tr><td className="px-4 py-3 font-mono">name / required / disabled</td><td className="px-4 py-3">Props form tiêu chuẩn được chuyển tiếp tới primitive.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Select hiện hỗ trợ chọn một mục. Với tìm kiếm hoặc chọn nhiều mục, dùng component chuyên biệt tương ứng.</p>
        </section>
        <CodeExamples examples={[
          { title: "Select không cần state", description: "Dùng defaultValue và name khi form xử lý submit theo chuẩn HTML.", code: `<Select\n  label="Ngôn ngữ"\n  name="language"\n  defaultValue="vi"\n  options={[\n    { value: "vi", label: "Tiếng Việt" },\n    { value: "en", label: "English" },\n    { value: "ja", label: "日本語", disabled: true },\n  ]}\n/>` },
          { title: "Controlled với lỗi xác thực", description: "Đưa giá trị vào state khi cần kiểm tra hoặc đồng bộ với form cha.", code: `<Select\n  label="Vai trò"\n  description="Chọn quyền truy cập thành viên."\n  options={roleOptions}\n  value={role}\n  onValueChange={setRole}\n  error={roleError}\n  required\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default SelectDetail
