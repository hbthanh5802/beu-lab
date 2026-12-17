import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Slider } from "@/components/ui/slider"
import { CodeExamples } from "@/components/dev/code-examples"

function SliderDetail() {
  const [volume, setVolume] = useState(35)

  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Slider</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Slider</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Chọn một giá trị số trong khoảng xác định. Có thể dùng bàn phím để điều chỉnh chính xác.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border"><div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div><div className="grid gap-7 bg-muted/20 p-8"><div className="flex items-center justify-between gap-4"><span className="text-sm font-medium">Volume</span><output htmlFor="volume-slider" className="rounded bg-muted px-2 py-1 font-mono text-sm">{volume}</output></div><Slider id="volume-slider" label="Volume" min={0} max={100} step={5} value={volume} onValueChange={setVolume} /></div></section>
        <section aria-labelledby="usage-heading" className="mt-14"><h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2><pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm leading-6"><code>{`<Slider
  label="Âm lượng"
  min={0}
  max={100}
  step={5}
  value={volume}
  onValueChange={setVolume}
/>`}</code></pre></section>
        <section aria-labelledby="props-heading" className="mt-14"><h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2><div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3">Giá trị số hiện tại hoặc ban đầu.</td></tr><tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3">Callback nhận một giá trị số khi kéo hoặc dùng bàn phím.</td></tr><tr><td className="px-4 py-3 font-mono">min / max / step</td><td className="px-4 py-3">Giới hạn giá trị và bước thay đổi; mặc định là 0, 100, 1.</td></tr><tr><td className="px-4 py-3 font-mono">label / description / error</td><td className="px-4 py-3">Nhãn truy cập, hướng dẫn và thông báo lỗi.</td></tr><tr><td className="px-4 py-3 font-mono">disabled / name</td><td className="px-4 py-3">Trạng thái và tích hợp form.</td></tr></tbody></table></div><p className="mt-3 text-sm text-muted-foreground">Component này dùng một thumb và trả về một số. Slider chọn khoảng nhiều thumb chưa thuộc V1.</p></section>
        <CodeExamples examples={[
          { title: "Giá trị số có nhãn", description: "Slider trả về một number để dùng trực tiếp trong state.", code: `const [volume, setVolume] = useState(35)\n\n<Slider\n  label="Âm lượng"\n  min={0}\n  max={100}\n  step={5}\n  value={volume}\n  onValueChange={setVolume}\n/>\n<output>{volume}%</output>` },
          { title: "Giới hạn và trạng thái disabled", description: "Đặt khoảng phù hợp với dữ liệu và khóa tương tác khi chưa thể chỉnh sửa.", code: `<Slider\n  label="Số lượng ghế"\n  min={1}\n  max={12}\n  step={1}\n  defaultValue={4}\n  disabled={!canEdit}\n/>` },
        ]} />
      </div>
    </main>
  )
}

export default SliderDetail
