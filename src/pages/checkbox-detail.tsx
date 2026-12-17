import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Checkbox } from "@/components/ui/checkbox"
import { CodeExamples } from "@/components/dev/code-examples"

function CheckboxDetail() {
  const [checked, setChecked] = useState<boolean | "indeterminate">("indeterminate")

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Checkbox</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Checkbox</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Chọn hoặc bỏ chọn một tùy chọn. Hỗ trợ trạng thái indeterminate cho các thao tác chọn một phần.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="flex min-h-56 flex-col items-center justify-center gap-5 bg-muted/20 p-8">
            <Checkbox label="Chọn tất cả thành viên" description="Ban đầu đang ở trạng thái chọn một phần." checked={checked} onCheckedChange={setChecked} />
            <p className="text-sm text-muted-foreground" aria-live="polite">Trạng thái: <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">{String(checked)}</code></p>
          </div>
        </section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`<Checkbox
  label="Nhận cập nhật email"
  description="Bạn có thể thay đổi lựa chọn sau."
  checked={subscribed}
  onCheckedChange={setSubscribed}
/>`}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">checked / defaultChecked</td><td className="px-4 py-3">Boolean hoặc `indeterminate`; trạng thái hiện tại hoặc ban đầu.</td></tr><tr><td className="px-4 py-3 font-mono">onCheckedChange</td><td className="px-4 py-3">Callback nhận trạng thái mới.</td></tr><tr><td className="px-4 py-3 font-mono">label / description / error</td><td className="px-4 py-3">Nhãn và nội dung trợ giúp/lỗi hiển thị cùng checkbox.</td></tr><tr><td className="px-4 py-3 font-mono">disabled / required / name / value</td><td className="px-4 py-3">Trạng thái và props form được hỗ trợ.</td></tr></tbody></table></div></section>
        <CodeExamples examples={[
          { title: "Checkbox được điều khiển", description: "Dùng checked và onCheckedChange khi form cha cần lưu giá trị.", code: `const [accepted, setAccepted] = useState(false)\n\n<Checkbox\n  name="terms"\n  value="accepted"\n  label="Tôi đồng ý với điều khoản"\n  checked={accepted}\n  onCheckedChange={(checked) => setAccepted(checked === true)}\n  required\n/>` },
          { title: "Chọn một phần", description: "Dùng indeterminate cho checkbox tổng hợp trạng thái các lựa chọn con.", code: `const [allSelected, setAllSelected] = useState<boolean | "indeterminate">("indeterminate")\n\n<Checkbox\n  label="Chọn tất cả thành viên"\n  checked={allSelected}\n  onCheckedChange={setAllSelected}\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default CheckboxDetail
