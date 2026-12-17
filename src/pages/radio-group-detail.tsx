import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { RadioGroup, type RadioOption } from "@/components/ui/radio-group"
import { CodeExamples } from "@/components/dev/code-examples"

const plans: RadioOption[] = [
  { value: "starter", label: "Starter", description: "Dành cho dự án cá nhân." },
  { value: "team", label: "Team", description: "Cộng tác cùng nhóm của bạn." },
  { value: "enterprise", label: "Enterprise", description: "Liên hệ bộ phận kinh doanh.", disabled: true },
]

function RadioGroupDetail() {
  const [plan, setPlan] = useState("team")
  const [showError, setShowError] = useState(false)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Radio Group</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Radio Group</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Chọn một giá trị trong danh sách lựa chọn loại trừ lẫn nhau.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border"><div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div><div className="grid gap-5 bg-muted/20 p-8 md:grid-cols-[1fr_auto]"><RadioGroup label="Gói dịch vụ" description="Chọn gói phù hợp với nhóm của bạn." options={plans} value={plan} onValueChange={(value) => { setPlan(value); setShowError(false) }} error={showError ? "Vui lòng chọn một gói." : undefined} name="plan" required /><div className="flex flex-col justify-between gap-4"><p className="text-sm text-muted-foreground">Giá trị: <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">{plan}</code></p><button type="button" onClick={() => setShowError(true)} className="min-h-9 cursor-pointer rounded-lg border border-border px-3 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Show error</button></div></div></section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`<RadioGroup
  label="Gói dịch vụ"
  options={[
    { value: "starter", label: "Starter" },
    { value: "team", label: "Team" },
  ]}
  value={plan}
  onValueChange={setPlan}
/>`}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">options</td><td className="px-4 py-3">Danh sách `{`{ value, label, description?, disabled? }`}.</td></tr><tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3">Giá trị chuỗi đang chọn hoặc ban đầu.</td></tr><tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3">Callback nhận giá trị được chọn.</td></tr><tr><td className="px-4 py-3 font-mono">label / description / error</td><td className="px-4 py-3">Nhãn cho cả nhóm, hướng dẫn và lỗi.</td></tr><tr><td className="px-4 py-3 font-mono">orientation</td><td className="px-4 py-3">`vertical` (mặc định) hoặc `horizontal`.</td></tr><tr><td className="px-4 py-3 font-mono">disabled / required / name</td><td className="px-4 py-3">Props form và trạng thái nhóm.</td></tr></tbody></table></div></section>
        <CodeExamples examples={[
          { title: "Giá trị mặc định trong form", description: "Dùng defaultValue khi không cần điều khiển mỗi lần chọn.", code: `<RadioGroup\n  name="plan"\n  label="Gói dịch vụ"\n  defaultValue="team"\n  required\n  options={[\n    { value: "starter", label: "Starter" },\n    { value: "team", label: "Team", description: "Dành cho nhóm nhỏ." },\n    { value: "enterprise", label: "Enterprise", disabled: true },\n  ]}\n/>` },
          { title: "Lựa chọn ngang", description: "Đổi orientation khi nhóm lựa chọn ngắn và có thể xếp cùng hàng.", code: `<RadioGroup\n  label="Chu kỳ thanh toán"\n  orientation="horizontal"\n  options={[\n    { value: "monthly", label: "Hàng tháng" },\n    { value: "yearly", label: "Hàng năm" },\n  ]}\n  value={billingCycle}\n  onValueChange={setBillingCycle}\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default RadioGroupDetail
