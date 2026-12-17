import { Undo2 } from 'lucide-react'
import { Link } from 'react-router'
import { AppHeader } from '@/components/app-header'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipProvider } from '@/components/ui/tooltip'

export default function TooltipDetail() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader activeSection="dev" />
      <main className="mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8">
        <Link to="/dev" className="text-sm text-muted-foreground hover:text-foreground">Components /</Link>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight">Tooltip</h1>
        <p className="mt-3 text-muted-foreground">Rê chuột hoặc dùng Tab để xem gợi ý. Nhấn Esc để đóng.</p>
        <TooltipProvider>
          <div className="mt-8 flex flex-wrap gap-3 rounded-xl border border-border p-6">
            <Tooltip trigger={<Button variant="outline" size="icon" aria-label="Hoàn tác"><Undo2 /></Button>}>
              Hoàn tác <kbd className="ml-1">Ctrl/⌘+Z</kbd>
            </Tooltip>
            <Tooltip side="bottom" showArrow={false} trigger={<Button variant="outline">Định dạng ảnh</Button>}>
              Hỗ trợ PNG và JPG
            </Tooltip>
            <Tooltip trigger={<span className="inline-flex"><Button disabled className="disabled:pointer-events-none">Tải ảnh</Button></span>}>
              Chưa có ảnh để tải
            </Tooltip>
          </div>
        </TooltipProvider>
        <h2 className="mt-10 text-xl font-semibold">Cách dùng</h2>
        <p className="mt-3 text-sm text-muted-foreground">Tooltip có mũi tên mặc định. Dùng <code>showArrow={"{false}"}</code> để ẩn. Hiệu ứng tự tắt khi hệ điều hành bật chế độ giảm chuyển động.</p>
        <p className="mt-3 text-sm text-muted-foreground">Dùng một TooltipProvider cho nhóm nút. Truyền một phần tử có thể nhận props và ref vào trigger. Với nút disabled, dùng span để hỗ trợ rê chuột và hiển thị lý do cạnh nút nếu người dùng cần đọc bằng bàn phím hoặc cảm ứng.</p>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-muted/20 p-5 text-sm"><code>{`<TooltipProvider>
  <Tooltip side="bottom" trigger={<Button aria-label="Hoàn tác"><Undo2 /></Button>}>
    Hoàn tác <kbd>Ctrl/⌘+Z</kbd>
  </Tooltip>
</TooltipProvider>`}</code></pre>
      </main>
    </div>
  )
}
