import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Switch } from "@/components/ui/switch"
import { CodeExamples } from "@/components/dev/code-examples"

function SwitchDetail() {
  const [enabled, setEnabled] = useState(false)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Switch</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Switch</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Bật hoặc tắt ngay một cài đặt. Trạng thái thay đổi tức thì khi người dùng gạt switch.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border"><div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div><div className="grid gap-5 bg-muted/20 p-8 md:grid-cols-[1fr_auto]"><Switch label="Thông báo email" description="Nhận thông tin cập nhật về tài khoản." checked={enabled} onCheckedChange={setEnabled} name="email-updates" /><p className="self-center text-sm text-muted-foreground" aria-live="polite">{enabled ? "Đang bật" : "Đang tắt"}</p></div></section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`<Switch
  label="Thông báo email"
  description="Nhận thông tin cập nhật về tài khoản."
  checked={emailUpdates}
  onCheckedChange={setEmailUpdates}
/>`}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">checked / defaultChecked</td><td className="px-4 py-3">Trạng thái boolean hiện tại hoặc ban đầu.</td></tr><tr><td className="px-4 py-3 font-mono">onCheckedChange</td><td className="px-4 py-3">Callback nhận giá trị bật/tắt mới.</td></tr><tr><td className="px-4 py-3 font-mono">label / description / error</td><td className="px-4 py-3">Nhãn và nội dung trợ giúp/lỗi.</td></tr><tr><td className="px-4 py-3 font-mono">disabled / required / name / value</td><td className="px-4 py-3">Props form và trạng thái tiêu chuẩn.</td></tr></tbody></table></div></section>
        <CodeExamples examples={[
          { title: "Cài đặt được điều khiển", description: "Cập nhật cài đặt ngay khi người dùng đổi trạng thái.", code: `const [emailUpdates, setEmailUpdates] = useState(false)\n\n<Switch\n  name="emailUpdates"\n  value="enabled"\n  label="Thông báo email"\n  description="Nhận tin tức và cập nhật sản phẩm."\n  checked={emailUpdates}\n  onCheckedChange={setEmailUpdates}\n/>` },
          { title: "Tùy chọn đang bị khóa", description: "Giữ switch hiển thị nhưng giải thích rằng cài đặt chưa khả dụng.", code: `<Switch\n  label="Xác thực hai bước"\n  description="Liên hệ quản trị viên để bật tính năng này."\n  checked={false}\n  disabled\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default SwitchDetail
