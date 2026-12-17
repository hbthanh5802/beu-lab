import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Accordion, type AccordionItem } from "@/components/ui/accordion"
import { CodeExamples } from "@/components/dev/code-examples"

const faqItems: AccordionItem[] = [
  { value: "shipping", title: "Khi nào đơn hàng được giao?", content: <p>Đơn hàng thường được giao trong 3–5 ngày làm việc. Thời gian có thể thay đổi theo khu vực.</p> },
  { value: "returns", title: "Tôi có thể đổi trả không?", content: <p>Bạn có thể yêu cầu đổi trả trong vòng 30 ngày kể từ khi nhận hàng.</p> },
  { value: "warranty", title: "Sản phẩm có bảo hành không?", content: <p>Sản phẩm được bảo hành 12 tháng kể từ ngày mua.</p>, disabled: true },
]

const settingsItems: AccordionItem[] = [
  { value: "email", title: "Thông báo email", content: <p>Nhận cập nhật quan trọng về tài khoản và đơn hàng qua email.</p> },
  { value: "product", title: "Tin tức sản phẩm", content: <p>Nhận thông tin về tính năng mới và các hướng dẫn sử dụng.</p> },
  { value: "security", title: "Cảnh báo bảo mật", content: <p>Thông báo khi có hoạt động đăng nhập hoặc thay đổi bảo mật.</p> },
]

function AccordionDetail() {
  return (
    <main className="min-h-svh bg-background text-foreground">
      <header className="border-b border-border/70"><div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"><Link to="/dev" className="text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="mr-2 inline size-4" aria-hidden="true" /> Tất cả components</Link><span className="text-sm font-medium">beu-lab <span className="font-normal text-muted-foreground">/ UI</span></span></div></header>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <nav aria-label="Breadcrumb" className="mb-7 text-sm text-muted-foreground"><Link to="/dev" className="hover:text-foreground">Components</Link><span className="mx-2">/</span><span className="text-foreground" aria-current="page">Accordion</span></nav>
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Accordion</h1><span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">Installed</span></div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">Nhóm các vùng nội dung có thể thu gọn. Chọn chế độ single cho FAQ hoặc multiple khi người dùng cần mở nhiều mục cùng lúc.</p>
        <section aria-labelledby="playground-heading" className="mt-10 overflow-hidden rounded-xl border border-border">
          <div className="border-b border-border px-5 py-3"><h2 id="playground-heading" className="font-medium">Playground</h2></div>
          <div className="grid gap-8 bg-muted/20 p-6 lg:grid-cols-2">
            <div className="grid content-start gap-3">
              <h3 className="text-sm font-medium">Single · một mục mở, có thể đóng</h3>
              <Accordion type="single" items={faqItems} collapsible defaultValue="shipping" />
            </div>
            <div className="grid content-start gap-3">
              <h3 className="text-sm font-medium">Multiple · mở nhiều mục</h3>
              <Accordion type="multiple" items={settingsItems} defaultValue={["email"]} />
            </div>
          </div>
        </section>
        <section aria-labelledby="usage-heading" className="mt-14">
          <h2 id="usage-heading" className="text-xl font-semibold tracking-tight">Cách dùng</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Mỗi item cần `value` duy nhất, `title` và `content`. Dùng `collapsible` cho chế độ single nếu cần cho phép đóng mục đang mở.</p>
        </section>
        <CodeExamples examples={[
          { title: "FAQ chỉ mở một mục", description: "Chế độ single phù hợp khi người dùng chỉ cần tập trung vào một câu trả lời tại một thời điểm.", code: `import { Accordion, type AccordionItem } from "@/components/ui/accordion"

const items: AccordionItem[] = [
  { value: "shipping", title: "Khi nào giao hàng?", content: <ShippingInfo /> },
  { value: "returns", title: "Chính sách đổi trả", content: <ReturnPolicy /> },
]

<Accordion type="single" items={items} collapsible />` },
          { title: "Controlled multiple", description: "Dùng danh sách value khi component cha cần biết các mục đang mở.", code: `const [openItems, setOpenItems] = useState<string[]>(["email"])

<Accordion
  type="multiple"
  items={settingsItems}
  value={openItems}
  onValueChange={setOpenItems}
/>` },
        ]} />
        <section aria-labelledby="props-heading" className="mt-14">
          <h2 id="props-heading" className="text-xl font-semibold tracking-tight">Props chính</h2>
          <div className="mt-4 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[640px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Kiểu / mặc định</th><th className="px-4 py-3 font-medium">Mục đích</th></tr></thead><tbody className="divide-y divide-border">
            <tr><td className="px-4 py-3 font-mono">items</td><td className="px-4 py-3 font-mono">AccordionItem[] · bắt buộc</td><td className="px-4 py-3">Các mục theo thứ tự hiển thị.</td></tr>
            <tr><td className="px-4 py-3 font-mono">type</td><td className="px-4 py-3 font-mono">`single` · mặc định</td><td className="px-4 py-3">Chọn một mục hoặc cho phép mở nhiều mục.</td></tr>
            <tr><td className="px-4 py-3 font-mono">value / defaultValue</td><td className="px-4 py-3 font-mono">string ở single; string[] ở multiple</td><td className="px-4 py-3">Trạng thái controlled hoặc trạng thái ban đầu.</td></tr>
            <tr><td className="px-4 py-3 font-mono">onValueChange</td><td className="px-4 py-3 font-mono">(value) =&gt; void</td><td className="px-4 py-3">Nhận value phù hợp với chế độ đang dùng.</td></tr>
            <tr><td className="px-4 py-3 font-mono">collapsible</td><td className="px-4 py-3 font-mono">boolean · false</td><td className="px-4 py-3">Chỉ dùng với single để cho phép đóng mục hiện tại.</td></tr>
            <tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3 font-mono">boolean · false</td><td className="px-4 py-3">Vô hiệu hóa toàn bộ nhóm.</td></tr>
            <tr><td className="px-4 py-3 font-mono">className</td><td className="px-4 py-3 font-mono">string</td><td className="px-4 py-3">Tùy chỉnh khung ngoài.</td></tr>
          </tbody></table></div>
          <h3 className="mt-8 font-medium">Props của item</h3>
          <div className="mt-3 overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[560px] text-left text-sm"><thead className="bg-muted/40 text-muted-foreground"><tr><th className="px-4 py-3 font-medium">Prop</th><th className="px-4 py-3 font-medium">Mô tả</th></tr></thead><tbody className="divide-y divide-border"><tr><td className="px-4 py-3 font-mono">value</td><td className="px-4 py-3">Chuỗi duy nhất định danh item trong Accordion.</td></tr><tr><td className="px-4 py-3 font-mono">title</td><td className="px-4 py-3">Nội dung trigger.</td></tr><tr><td className="px-4 py-3 font-mono">content</td><td className="px-4 py-3">ReactNode được hiện khi item mở.</td></tr><tr><td className="px-4 py-3 font-mono">disabled</td><td className="px-4 py-3">Vô hiệu hóa riêng item này.</td></tr></tbody></table></div>
          <p className="mt-3 text-sm text-muted-foreground">Radix hỗ trợ thao tác bàn phím giữa các trigger và liên kết trạng thái panel với trigger bằng ARIA.</p>
        </section>
      </div>
    </main>
  )
}

export default AccordionDetail
