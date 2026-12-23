import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react'
import {
  ArrowRight, ChevronDown, CircleHelp, Clipboard, Crop, Download, EyeOff, Hand, ImagePlus,
  Minus, MousePointer2, MoveUpRight, Plus, Redo2, RotateCcw, Square, Type, Undo2, Upload, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipProvider } from '@/components/ui/tooltip'
import { AlertDialog } from '@/components/ui/alert-dialog'
import { Collapsible } from '@/components/ui/collapsible'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { DropdownMenu } from '@/components/ui/dropdown-menu'
import { EmptyState } from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Sheet } from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Toaster } from '@/components/ui/sonner'
import { toast } from '@/components/ui/sonner-toast'
import { decrementAnnotationNumber, drawNumberBadge, drawAnnotations, getAnnotationBounds, getBlurBrushPath, incrementAnnotationNumber, isAnnotationNumber, type Annotation, type AnnotationKind, type AnnotationTool } from '@/lib/image-annotation'

const palette = [
  { name: 'Đỏ', value: '#E53935' },
  { name: 'Xanh dương', value: '#2563EB' },
  { name: 'Cam', value: '#F97316' },
  { name: 'Xanh lá', value: '#16A34A' },
  { name: 'Vàng', value: '#EAB308' },
  { name: 'Đen', value: '#111827' },
  { name: 'Trắng', value: '#FFFFFF' },
]
const toolOptions: { id: AnnotationTool; label: string; shortcut: string; icon: typeof MousePointer2 }[] = [
  { id: 'hand', label: 'Bàn tay', shortcut: 'H', icon: Hand },
  { id: 'select', label: 'Chọn', shortcut: 'V', icon: MousePointer2 },
  { id: 'number', label: 'Đánh số', shortcut: 'N', icon: CircleHelp },
  { id: 'rectangle', label: 'Khung', shortcut: 'R', icon: Square },
  { id: 'arrow', label: 'Mũi tên', shortcut: 'A', icon: MoveUpRight },
  { id: 'text', label: 'Văn bản', shortcut: 'T', icon: Type },
  { id: 'blur', label: 'Làm mờ', shortcut: 'B', icon: EyeOff },
  { id: 'mosaic', label: 'Mosaic', shortcut: 'M', icon: Crop },
]
const toolHints: Record<AnnotationTool, string> = {
  hand: 'Phóng to rồi kéo ảnh để xem các góc khác. Bạn cũng có thể Tab vào vùng ảnh và dùng phím mũi tên.',
  select: 'Bấm vào chú thích để chọn, kéo để di chuyển hoặc nhấn Delete để xóa.',
  number: 'Nhập số hoặc chữ (1, 1.1a, A), rồi bấm lên ảnh để đặt. Bấm đúp vào số đã đặt để sửa.',
  rectangle: 'Kéo trên ảnh để khoanh vùng. Chỉnh độ dày viền và độ đậm nền ở bên dưới.',
  arrow: 'Kéo từ điểm bắt đầu đến nơi đầu mũi tên sẽ chỉ vào.',
  text: 'Bấm lên ảnh, nhập nội dung rồi chọn Chèn văn bản. Bấm đúp vào chữ để sửa.',
  blur: 'Kéo để khoanh vùng hoặc chọn Cọ mờ để tô tự do.',
  mosaic: 'Kéo trên ảnh để tạo vùng làm mờ dạng ô vuông.',
}

const sizeOptions = {
  number: { label: 'Kích thước thẻ', initial: 28, min: 12, max: 64 },
  rectangle: { label: 'Độ dày viền', initial: 3, min: 1, max: 24 },
  arrow: { label: 'Độ dày nét', initial: 4, min: 1, max: 24 },
  text: { label: 'Cỡ chữ', initial: 28, min: 12, max: 64 },
  blur: { label: 'Mức làm mờ', initial: 40, min: 5, max: 160 },
} satisfies Record<Exclude<AnnotationKind, 'mosaic'>, { label: string; initial: number; min: number; max: number }>

const shortcuts: Record<string, AnnotationTool> = { h: 'hand', v: 'select', n: 'number', r: 'rectangle', a: 'arrow', t: 'text', b: 'blur', m: 'mosaic' }
type HistoryEntry = { annotations: Annotation[]; numbering: string }

const defaultNumbering = '1'
const clone = (items: Annotation[]) => items.map((item) => ({ ...item }))
const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`

function NumberBadgePreview({ value, color, size, label, outlined = false }: { value: string; color: string; size: number; label: string; outlined?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const displaySize = Math.min(68, Math.max(32, size * 1.75))

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    context.clearRect(0, 0, canvas.width, canvas.height)
    drawNumberBadge(context, size, size, size, color, value, outlined)
  }, [value, color, size, outlined])

  return (
    <div className="grid min-w-0 justify-items-center gap-1.5">
      <div className="grid h-20 w-full place-items-center">
        <canvas ref={canvasRef} width={size * 2} height={size * 2}
          className="h-auto max-w-full" style={{ width: displaySize }}
          role="img" aria-label={value} />
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  )
}

function AnnotatorHelp() {
  return (
    <Sheet title="Hướng dẫn chú thích ảnh"
      description="Mở ảnh, thêm chú thích rồi lưu kết quả ngay trong trình duyệt."
      trigger={<Button type="button" variant="ghost" size="sm"><CircleHelp aria-hidden="true" /> Hướng dẫn</Button>}>
      <div className="space-y-5 text-sm">
        <section className="space-y-2">
          <h2 className="font-semibold">1. Mở ảnh</h2>
          <p className="text-muted-foreground">
            Chọn ảnh từ thiết bị, kéo thả ảnh vào vùng làm việc hoặc dán bằng <kbd>Ctrl/⌘ + V</kbd>.
          </p>
        </section>
        <section className="space-y-2 border-t border-border pt-4">
          <h2 className="font-semibold">2. Thêm và chỉnh sửa chú thích</h2>
          <ul className="space-y-3">
            {toolOptions.map(({ id, label, shortcut }) => (
              <li key={id}>
                <div className="flex items-center gap-2 font-medium">
                  {label}
                  <kbd className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">{shortcut}</kbd>
                </div>
                <p className="mt-1 text-muted-foreground">{toolHints[id]}</p>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">
            Hoàn tác bằng <kbd>Ctrl/⌘ + Z</kbd>. Làm lại bằng <kbd>Ctrl + Y</kbd> hoặc <kbd>Ctrl/⌘ + Shift + Z</kbd>.
          </p>
        </section>
        <section className="space-y-2 border-t border-border pt-4">
          <h2 className="font-semibold">3. Lưu kết quả</h2>
          <p className="text-muted-foreground">
            Chọn <strong>Copy ảnh</strong> để dán vào tài liệu, hoặc <strong>Tải ảnh</strong> để lưu PNG hay JPG.
            Ảnh xuất giữ độ phân giải gốc.
          </p>
        </section>
      </div>
    </Sheet>
  )
}

function ColorPalette({ color, onChange, label }: { color: string; onChange: (color: string) => void; label: string }) {
  return (
    <div className="flex flex-wrap items-center gap-1" role="group" aria-label={label}>
      {palette.map((swatch) => (
        <Button key={swatch.value} type="button" variant="ghost" size="icon-xs"
          aria-label={swatch.name} aria-pressed={color === swatch.value} title={swatch.name}
          className="aria-pressed:ring-2 aria-pressed:ring-ring"
          onClick={() => onChange(swatch.value)}>
          <span className="size-4 rounded-full border border-border" style={{ background: swatch.value }} />
        </Button>
      ))}
      <Input aria-label={`${label} tùy chỉnh`} type="color" value={color}
        onChange={(event) => onChange(event.target.value)} className="h-8 w-12 p-1" />
    </div>
  )
}

function HistoryTooltip({ available, hint, children }: { available: boolean; hint: string; children: React.ReactElement }) {
  return <Tooltip trigger={available ? children : <span className="inline-flex">{children}</span>}>{hint}</Tooltip>
}

function ClearAnnotationsButton(props: React.ComponentProps<typeof Button> & { asChild?: false }) {
  const button = <Button {...props} type="button" variant="ghost" size="icon-sm" aria-label="Xóa tất cả"
    className="disabled:pointer-events-none"><RotateCcw /></Button>
  return <Tooltip trigger={props.disabled ? <span className="inline-flex">{button}</span> : button}>
    Xóa tất cả chú thích
  </Tooltip>
}

export default function ImageAnnotator() {
  const inputRef = useRef<HTMLInputElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const panRef = useRef<{ pointerId: number; x: number; y: number } | null>(null)
  const [isPanning, setIsPanning] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const brushCursorRef = useRef<HTMLSpanElement>(null)
  const openImageButtonRef = useRef<HTMLButtonElement>(null)
  const dragRef = useRef<{ mode: 'draw' | 'move' | 'resize'; pointerId: number; id: string; x: number; y: number; origin: Annotation; handle?: 'nw' | 'ne' | 'sw' | 'se' } | null>(null)
  const imageRequestRef = useRef(0)
  const historyRef = useRef<{ undo: HistoryEntry[]; redo: HistoryEntry[] }>({ undo: [], redo: [] })
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [openImageDialog, setOpenImageDialog] = useState(false)
  const [pendingImage, setPendingImage] = useState<{ image: HTMLImageElement; name: string } | null>(null)
  const imageDialogOpen = openImageDialog || pendingImage !== null
  const [annotations, setAnnotations] = useState<Annotation[]>([])
  const annotationsRef = useRef(annotations)
  const [blurDraft, setBlurDraft] = useState<{ item: Annotation; size: number } | null>(null)
  const [textEditor, setTextEditor] = useState<{ mode: 'insert' | 'edit'; item: Annotation; value: string; maxSize: number } | null>(null)
  const [numberEditor, setNumberEditor] = useState<{ id: string; value: string } | null>(null)
  const editorOpen = textEditor !== null || numberEditor !== null
  const editedNumber = numberEditor?.value ?? ''
  const validEditedNumber = isAnnotationNumber(editedNumber)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [tool, setTool] = useState<AnnotationTool>('select')
  const [blurMode, setBlurMode] = useState<'rectangle' | 'brush'>('rectangle')
  const [brushDiameter, setBrushDiameter] = useState(64)
  const brushActive = tool === 'blur' && blurMode === 'brush'
  const [color, setColor] = useState('#E53935')
  const [textColor, setTextColor] = useState('#E53935')
  const [toolSizes, setToolSizes] = useState<Partial<Record<AnnotationKind, number>>>({})
  const drawingTool = tool === 'select' || tool === 'hand' || tool === 'mosaic' ? null : tool
  const sizeOption = drawingTool ? sizeOptions[drawingTool] : null
  const size = drawingTool ? toolSizes[drawingTool] ?? sizeOptions[drawingTool].initial : 1
  const [autoNumber, setAutoNumber] = useState(true)
  const [numbering, setNumbering] = useState(defaultNumbering)
  const numberingRef = useRef(numbering)
  const nextNumber = numbering
  const validNextNumber = isAnnotationNumber(nextNumber)
  const nextPreviewNumber = validNextNumber ? incrementAnnotationNumber(nextNumber) : null
  const previousNumber = validNextNumber ? decrementAnnotationNumber(nextNumber) : null
  const updateNumbering = useCallback((next: string) => {
    numberingRef.current = next
    setNumbering(next)
  }, [])
  const [fillOpacity, setFillOpacity] = useState(0)
  const [historyAvailability, setHistoryAvailability] = useState({ undo: 0, redo: 0 })
  const [zoom, setZoom] = useState(1)
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const [busy, setBusy] = useState(false)

  const commit = useCallback((next: Annotation[]) => {
    historyRef.current.undo.push({ annotations: clone(annotationsRef.current), numbering: numberingRef.current })
    if (historyRef.current.undo.length > 80) historyRef.current.undo.shift()
    historyRef.current.redo = []
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
    annotationsRef.current = next
    setAnnotations(next)
  }, [])

  const closeImageDialog = () => {
    imageRequestRef.current += 1
    setOpenImageDialog(false)
    setPendingImage(null)
  }

  const applyImage = useCallback((next: { image: HTMLImageElement; name: string }) => {
    setImage(next.image)
    setFileName(next.name)
    annotationsRef.current = []
    setAnnotations([])
    historyRef.current = { undo: [], redo: [] }
    setHistoryAvailability({ undo: 0, redo: 0 })
    dragRef.current = null
    panRef.current = null
    setIsPanning(false)
    setBlurDraft(null)
    setTextEditor(null)
    setNumberEditor(null)
    setSelectedId(null)
    updateNumbering(defaultNumbering)
    setZoom(1)
    setOpenImageDialog(false)
    setPendingImage(null)
  }, [updateNumbering])

  const loadFile = useCallback((file: File) => {
    const request = ++imageRequestRef.current
    const url = URL.createObjectURL(file)
    const nextImage = new Image()
    nextImage.onload = () => {
      URL.revokeObjectURL(url)
      if (request !== imageRequestRef.current) return
      const next = { image: nextImage, name: file.name || 'Ảnh đã dán' }
      const { undo, redo } = historyRef.current
      if (annotationsRef.current.length || undo.length || redo.length) {
        setPendingImage(next)
      } else {
        applyImage(next)
      }
    }
    nextImage.onerror = () => {
      URL.revokeObjectURL(url)
      if (request === imageRequestRef.current) toast.error('Không thể mở ảnh này trong trình duyệt.')
    }
    nextImage.src = url
  }, [applyImage])

  const acceptFiles = useCallback((files: FileList | File[]) => {
    const file = Array.from(files).find((candidate) => candidate.type.startsWith('image/'))
    if (file) loadFile(file)
    else toast.error('Không tìm thấy tệp ảnh.')
  }, [loadFile])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const measure = () => setStageSize({ width: stage.clientWidth, height: stage.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    return () => observer.disconnect()
  }, [image])

  const scale = image
    ? Math.min(1, (Math.max(1, stageSize.width - 48)) / image.naturalWidth, (Math.max(1, stageSize.height - 48)) / image.naturalHeight) * zoom
    : 1
  const displayWidth = image ? Math.max(1, image.naturalWidth * scale) : 1
  const displayHeight = image ? Math.max(1, image.naturalHeight * scale) : 1

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !image) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(displayWidth * dpr)
    canvas.height = Math.round(displayHeight * dpr)
    context.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0)
    context.clearRect(0, 0, image.naturalWidth, image.naturalHeight)
    context.drawImage(image, 0, 0)
    const preview = blurDraft
      ? annotations.map((item) => item === blurDraft.item && item.id === selectedId ? { ...item, size: blurDraft.size } : item)
      : annotations
    drawAnnotations(context, image, preview, selectedId, scale)
  }, [image, annotations, blurDraft, selectedId, displayWidth, displayHeight, scale])

  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      if (event.defaultPrevented || editorOpen || pendingImage) return
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('input, textarea, [contenteditable]:not([contenteditable="false"])')) return
      if (target?.closest('[role=dialog], [role=alertdialog]') && !openImageDialog) return
      const clipboard = event.clipboardData
      if (!clipboard) return
      const file = Array.from(clipboard.files).find((item) => item.type.startsWith('image/'))
        ?? Array.from(clipboard.items)
          .find((item) => item.kind === 'file' && item.type.startsWith('image/'))?.getAsFile()
      if (file) {
        event.preventDefault()
        loadFile(file)
      } else if (openImageDialog) {
        toast.error('Clipboard chưa có ảnh. Hãy sao chép ảnh hoặc chọn tệp từ thiết bị.')
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [loadFile, editorOpen, openImageDialog, pendingImage])

  const undo = useCallback(() => {
    const previous = historyRef.current.undo.pop()
    if (!previous) return
    historyRef.current.redo.push({ annotations: clone(annotationsRef.current), numbering: numberingRef.current })
    annotationsRef.current = previous.annotations
    setAnnotations(previous.annotations)
    setSelectedId(null)
    updateNumbering(previous.numbering)
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }, [updateNumbering])
  const redo = useCallback(() => {
    const next = historyRef.current.redo.pop()
    if (!next) return
    historyRef.current.undo.push({ annotations: clone(annotationsRef.current), numbering: numberingRef.current })
    annotationsRef.current = next.annotations
    setAnnotations(next.annotations)
    setSelectedId(null)
    updateNumbering(next.numbering)
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }, [updateNumbering])

  const openTextEdit = (item: Annotation) => {
    setSelectedId(item.id)
    setTextEditor({ mode: 'edit', item, value: item.text ?? '', maxSize: Math.max(sizeOptions.text.max, Math.ceil(item.size)) })
  }

  const saveText = () => {
    if (!textEditor || !textEditor.value.trim()) return
    const { item, mode, value } = textEditor
    const current = annotationsRef.current
    if (mode === 'insert') {
      commit([...current, { ...item, text: value }])
      setSelectedId(item.id)
      setTextColor(item.color)
      setToolSizes((current) => ({ ...current, text: item.size }))
    } else {
      const existing = current.find((entry) => entry.id === item.id && entry.kind === 'text')
      if (existing && (existing.text !== value || existing.color !== item.color || existing.size !== item.size)) {
        commit(current.map((entry) => entry === existing
          ? { ...entry, text: value, color: item.color, size: item.size }
          : entry))
      }
    }
    setTextEditor(null)
  }

  const pointFromEvent = (event: { clientX: number; clientY: number; currentTarget: HTMLCanvasElement }) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    return { x: (event.clientX - bounds.left) / scale, y: (event.clientY - bounds.top) / scale }
  }

  const findHit = (x: number, y: number) => {
    if (!image) return null
    const context = canvasRef.current?.getContext('2d')
    for (const item of [...annotationsRef.current].reverse()) {
      if (!context) continue
      const bounds = getAnnotationBounds(context, item)
      if (!bounds || x < bounds.left - 5 || x > bounds.left + bounds.width + 5 ||
        y < bounds.top - 5 || y > bounds.top + bounds.height + 5) continue
      if (!item.brush) return item
      context.save()
      context.resetTransform()
      const inside = context.isPointInPath(getBlurBrushPath(item), x, y)
      context.restore()
      if (inside) return item
    }
    return null
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (imageDialogOpen || editorOpen || !image || !canvasRef.current || event.button !== 0 || !event.isPrimary || dragRef.current || panRef.current) return
    if (tool === 'hand') {
      const stage = stageRef.current
      if (!stage) return
      event.preventDefault()
      stage.focus({ preventScroll: true })
      event.currentTarget.setPointerCapture(event.pointerId)
      panRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY }
      setIsPanning(true)
      return
    }
    const point = pointFromEvent(event)
    if (tool === 'text') {
      const hit = findHit(point.x, point.y)
      if (hit?.kind === 'text') {
        setSelectedId(hit.id)
        return
      }
      const item: Annotation = { id: uid(), kind: 'text', ...point, width: 0, height: 0, color: textColor, size }
      setTextEditor({ mode: 'insert', item, value: '', maxSize: sizeOptions.text.max })
      return
    }
    canvasRef.current.setPointerCapture(event.pointerId)
    if (tool === 'select') {
      const hit = findHit(point.x, point.y)
      if (!hit) { setSelectedId(null); return }
      setSelectedId(hit.id)
      const bounds = getAnnotationBounds(canvasRef.current.getContext('2d')!, hit)!
      const corners = [
        { x: bounds.left, y: bounds.top, handle: 'nw' as const },
        { x: bounds.left + bounds.width, y: bounds.top, handle: 'ne' as const },
        { x: bounds.left, y: bounds.top + bounds.height, handle: 'sw' as const },
        { x: bounds.left + bounds.width, y: bounds.top + bounds.height, handle: 'se' as const },
      ]
      const handle = hit.brush ? undefined : corners.find((corner) => Math.hypot(point.x - corner.x, point.y - corner.y) < 14 / scale)
      dragRef.current = { mode: handle ? 'resize' : 'move', pointerId: event.pointerId, id: hit.id, x: point.x, y: point.y, origin: hit, handle: handle?.handle }
      return
    }
    if (tool === 'number') {
      const hit = findHit(point.x, point.y)
      if (hit?.kind === 'number') {
        setSelectedId(hit.id)
        return
      }
      if (!validNextNumber) {
        toast.error('Nhập số tiếp theo hợp lệ trong bảng tùy chỉnh.')
        return
      }
      const item: Annotation = { id: uid(), kind: 'number', x: point.x, y: point.y, width: 0, height: 0, color, size, number: nextNumber }
      commit([...annotationsRef.current, item])
      if (autoNumber) updateNumbering(incrementAnnotationNumber(nextNumber))
      setSelectedId(item.id)
      return
    }
    const kind = tool
    const item: Annotation = { id: uid(), kind, x: point.x, y: point.y, width: 0, height: 0, color, size, fillOpacity: kind === 'rectangle' ? fillOpacity : 0 }
    if (brushActive) item.brush = { diameter: brushDiameter, points: [{ x: 0, y: 0 }] }
    dragRef.current = { mode: 'draw', pointerId: event.pointerId, id: item.id, x: point.x, y: point.y, origin: item }
    setSelectedId(item.id)
    const next = [...annotationsRef.current, item]
    annotationsRef.current = next
    setAnnotations(next)
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const pan = panRef.current
    if (pan) {
      const stage = stageRef.current
      if (pan.pointerId !== event.pointerId || !stage) return
      stage.scrollLeft -= event.clientX - pan.x
      stage.scrollTop -= event.clientY - pan.y
      pan.x = event.clientX
      pan.y = event.clientY
      return
    }
    const drag = dragRef.current
    if (drag && drag.pointerId !== event.pointerId) return
    const point = pointFromEvent(event)
    const cursor = brushCursorRef.current
    if (cursor && event.pointerType !== 'touch') {
      cursor.style.left = `${point.x * scale}px`
      cursor.style.top = `${point.y * scale}px`
      cursor.hidden = false
    }
    if (!drag) return
    const dx = point.x - drag.x
    const dy = point.y - drag.y
    const next = annotationsRef.current.map((item) => {
      if (item.id !== drag.id) return item
      if (drag.mode === 'draw' && item.brush) {
        const last = item.brush.points.at(-1)
        if (last?.x === dx && last.y === dy) return item
        return { ...item, brush: { ...item.brush, points: [...item.brush.points, { x: dx, y: dy }] } }
      }
      if (drag.mode === 'draw') return { ...item, width: dx, height: dy }
      if (drag.mode === 'move') return { ...drag.origin, x: drag.origin.x + dx, y: drag.origin.y + dy }
      const bounds = getAnnotationBounds(canvasRef.current!.getContext('2d')!, drag.origin)!
      const west = drag.handle === 'nw' || drag.handle === 'sw'
      const north = drag.handle === 'nw' || drag.handle === 'ne'
      const left = west ? Math.min(bounds.left + dx, bounds.left + bounds.width - 16) : bounds.left
      const top = north ? Math.min(bounds.top + dy, bounds.top + bounds.height - 16) : bounds.top
      const right = west ? bounds.left + bounds.width : Math.max(bounds.left + bounds.width + dx, bounds.left + 16)
      const bottom = north ? bounds.top + bounds.height : Math.max(bounds.top + bounds.height + dy, bounds.top + 16)
      if (item.kind === 'number') {
        const radius = Math.max(8, Math.min(right - left, bottom - top) / 2)
        return { ...drag.origin, x: west ? right - radius : left + radius, y: north ? bottom - radius : top + radius, size: radius }
      }
      if (item.kind === 'text') return { ...drag.origin, size: Math.max(12, drag.origin.size + (dx + dy) / 4) }
      return { ...drag.origin, x: left, y: top, width: right - left, height: bottom - top }
    })
    annotationsRef.current = next
    setAnnotations(next)
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (panRef.current?.pointerId === event.pointerId) {
      if (event.type === 'pointerup') onPointerMove(event)
      panRef.current = null
      setIsPanning(false)
      return
    }
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (drag.mode === 'draw' && drag.origin.brush) {
      if (event.type === 'pointerup') {
        onPointerMove(event)
      } else {
        const next = annotationsRef.current.filter((item) => item.id !== drag.id)
        annotationsRef.current = next
        setAnnotations(next)
        setSelectedId(null)
        dragRef.current = null
        return
      }
    }
    dragRef.current = null
    if (drag.mode !== 'draw' && annotationsRef.current.find((item) => item.id === drag.id) === drag.origin) return
    if (drag.mode === 'draw') {
      const result = annotationsRef.current.find((item) => item.id === drag.id)
      if (result && !result.brush && Math.abs(result.width) < 5 && Math.abs(result.height) < 5) {
        const filtered = annotationsRef.current.filter((item) => item.id !== drag.id)
        annotationsRef.current = filtered
        setAnnotations(filtered)
        setSelectedId(null)
        return
      }
    }
    historyRef.current.undo.push({
      annotations: clone(drag.mode === 'draw' ? annotationsRef.current.filter((item) => item.id !== drag.id) : annotationsRef.current.map((item) => item.id === drag.id ? drag.origin : item)),
      numbering: numberingRef.current,
    })
    if (historyRef.current.undo.length > 80) historyRef.current.undo.shift()
    historyRef.current.redo = []
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }

  const openNumberEdit = (item: Annotation) => {
    setSelectedId(item.id)
    setNumberEditor({ id: item.id, value: String(item.number ?? 1) })
  }

  const saveNumber = () => {
    if (!numberEditor || !validEditedNumber) return
    const current = annotationsRef.current
    const item = current.find(({ id, kind }) => id === numberEditor.id && kind === 'number')
    if (item && String(item.number ?? 1) !== editedNumber) {
      commit(current.map((entry) => entry === item ? { ...item, number: editedNumber } : entry))
    }
    setNumberEditor(null)
  }

  const onDoubleClick = (event: ReactMouseEvent<HTMLCanvasElement>) => {
    if (tool === 'hand') return
    const point = pointFromEvent(event)
    const hit = findHit(point.x, point.y)
    if (hit?.kind === 'text') openTextEdit(hit)
    if (hit?.kind === 'number') openNumberEdit(hit)
  }

  const exportCanvas = useCallback((format: 'image/png' | 'image/jpeg') => {
    if (!image) return null
    const output = document.createElement('canvas')
    output.width = image.naturalWidth
    output.height = image.naturalHeight
    const context = output.getContext('2d')
    if (!context) return null
    context.drawImage(image, 0, 0)
    drawAnnotations(context, image, annotationsRef.current)
    if (format === 'image/jpeg') {
      context.globalCompositeOperation = 'destination-over'
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, output.width, output.height)
    }
    return output
  }, [image])

  const copyImage = async () => {
    const output = exportCanvas('image/png')
    if (!output) return
    if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
      toast.error('Trình duyệt chưa hỗ trợ copy ảnh. Hãy tải ảnh xuống thay thế.')
      return
    }
    setBusy(true)
    try {
      const blob = await new Promise<Blob>((resolve, reject) => output.toBlob((result) => result ? resolve(result) : reject(new Error('PNG export failed')), 'image/png'))
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      toast.success('Đã copy ảnh vào clipboard.')
    } catch {
      toast.error('Không thể copy. Hãy kiểm tra quyền clipboard của trình duyệt.')
    } finally {
      setBusy(false)
    }
  }

  const downloadImage = (format: 'png' | 'jpg') => {
    const output = exportCanvas(format === 'png' ? 'image/png' : 'image/jpeg')
    if (!output) return
    output.toBlob((blob) => {
      if (!blob) { toast.error('Không thể xuất ảnh này.'); return }
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.download = `${fileName.replace(/\.[^.]+$/, '') || 'annotated-image'}.${format}`
      anchor.href = url
      anchor.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    }, format === 'png' ? 'image/png' : 'image/jpeg', 0.94)
  }

  const deleteSelected = useCallback(() => {
    if (!selectedId) return
    commit(annotationsRef.current.filter((item) => item.id !== selectedId))
    setSelectedId(null)
  }, [commit, selectedId])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (imageDialogOpen || editorOpen || dragRef.current || panRef.current || event.defaultPrevented || event.isComposing || target?.closest('[role=dialog], [role=alertdialog], [role=menu], [role=slider]') || target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return
      const command = event.metaKey || event.ctrlKey
      if (command && event.key.toLowerCase() === 'z') { event.preventDefault(); if (event.shiftKey) redo(); else undo(); return }
      if (command && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); return }
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedId) { event.preventDefault(); deleteSelected(); return }
      if (!command && shortcuts[event.key.toLowerCase()]) setTool(shortcuts[event.key.toLowerCase()])
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [deleteSelected, redo, selectedId, editorOpen, imageDialogOpen, undo])

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files?.length) acceptFiles(event.currentTarget.files)
    event.currentTarget.value = ''
  }
  const selected = annotations.find((item) => item.id === selectedId)
  const activeTool = toolOptions.find(({ id }) => id === tool)
  const numberItems = annotations.filter((item) => item.kind === 'number')

  return (
    <div className="annotator-app flex h-dvh min-h-dvh flex-col bg-background text-foreground">
      <AppHeader activeSection="tools" contextLabel="Chú thích ảnh" />
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={onFileChange} />
      <TooltipProvider>
      <main className="flex min-w-0 flex-1 flex-col" aria-label="Chú thích ảnh">
        {image && (
          <section className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-3 py-2 sm:px-5" aria-label="Thanh công cụ">
              <div className="flex flex-wrap items-center gap-0.5" role="group" aria-label="Công cụ chú thích">
                {toolOptions.map(({ id, label, shortcut, icon: Icon }) => (
                  <Tooltip key={id} trigger={
                      <Button type="button" variant={tool === id ? 'default' : 'ghost'} size="sm"
                        className="min-h-11 min-w-11 sm:min-h-8 sm:min-w-8"
                        aria-label={label} aria-keyshortcuts={shortcut} aria-pressed={tool === id}
                        onClick={() => setTool(id)}>
                        <Icon aria-hidden="true" /><span className="hidden xl:inline">{label}</span>
                      </Button>
                  }>
                    {label} <kbd className="ml-1 font-mono">{shortcut}</kbd>
                  </Tooltip>
                ))}
              </div>

            <div className="flex items-center gap-1" role="group" aria-label="Lịch sử chỉnh sửa">
              <Separator orientation="vertical" className="my-1 mr-1 hidden sm:block" />
              <HistoryTooltip available={Boolean(historyAvailability.undo)} hint="Hoàn tác (Ctrl/⌘+Z)"><Button type="button" variant="ghost" size="icon-sm" aria-label="Hoàn tác" onClick={undo} className="disabled:pointer-events-none" disabled={!historyAvailability.undo}><Undo2 /></Button></HistoryTooltip>
              <HistoryTooltip available={Boolean(historyAvailability.redo)} hint="Làm lại (Ctrl+Y / ⌘+Shift+Z)"><Button type="button" variant="ghost" size="icon-sm" aria-label="Làm lại" onClick={redo} className="disabled:pointer-events-none" disabled={!historyAvailability.redo}><Redo2 /></Button></HistoryTooltip>
              <AlertDialog title="Xóa tất cả chú thích?" description="Bạn có thể hoàn tác để khôi phục các chú thích."
                confirmLabel="Xóa tất cả" onConfirm={() => { commit([]); setSelectedId(null); updateNumbering(defaultNumbering) }}
                trigger={<ClearAnnotationsButton disabled={!annotations.length} />} />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1 sm:ml-auto" role="group" aria-label="Thao tác với ảnh">
              <span className="hidden max-w-32 truncate text-xs text-muted-foreground 2xl:inline" title={fileName}>{fileName}</span>
              <Button ref={openImageButtonRef} type="button" variant="ghost" size="sm" onClick={() => setOpenImageDialog(true)}><Upload /> Mở ảnh</Button>
              <Button type="button" size="sm" isLoading={busy} onClick={copyImage}><Clipboard /> Copy ảnh</Button>
              <DropdownMenu
                trigger={<Button type="button" variant="outline" size="sm"><Download /> Tải ảnh <ChevronDown /></Button>}
                items={[
                  { label: 'Tải PNG', onSelect: () => downloadImage('png') },
                  { label: 'Tải JPG', onSelect: () => downloadImage('jpg') },
                ]}
              />
              <AnnotatorHelp />
            </div>
          </section>
        )}

      <div className={`grid min-h-0 flex-1 ${image ? 'grid-rows-[auto_minmax(12rem,1fr)] lg:grid-cols-[minmax(0,1fr)_17rem] lg:grid-rows-[minmax(0,1fr)]' : 'grid-rows-1'}`}>
        {image && (
          <aside aria-label="Tùy chỉnh công cụ" className="h-40 shrink-0 overflow-auto border-b border-border bg-background p-4 lg:order-2 lg:h-auto lg:border-b-0 lg:border-l">
            <h2 className="mb-2 text-sm font-semibold">{activeTool?.label}</h2>
            <Collapsible className="mb-4" title="Cách dùng">
              <p className="text-xs leading-relaxed text-muted-foreground">{toolHints[tool]}</p>
              {tool === 'number' && (
                <div className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                  <p className="font-medium text-foreground">Các kiểu đánh số</p>
                  <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1.5 text-muted-foreground">
                    <dt>Số nguyên</dt><dd className="font-mono text-foreground">1 → 2 → 3</dd>
                    <dt>Phân cấp</dt><dd className="font-mono text-foreground">1.1 → 1.2</dd>
                    <dt>Số và chữ</dt><dd className="font-mono text-foreground">2a → 2b</dd>
                    <dt>Phân cấp và chữ</dt><dd className="font-mono text-foreground">1.1A → 1.1B</dd>
                    <dt>Chữ độc lập</dt><dd className="font-mono text-foreground">A → B → C</dd>
                  </dl>
                  <p className="leading-relaxed text-muted-foreground">
                    Có thể dùng chữ hoa hoặc chữ thường. Tự tăng phần cuối, ví dụ <span className="font-mono text-foreground">1.9 → 1.10</span> và <span className="font-mono text-foreground">z → aa</span>.
                  </p>
                </div>
              )}
              <p className="mt-2 text-xs text-muted-foreground">
                Phím tắt <kbd className="ml-1 rounded bg-muted px-1.5 py-0.5 text-foreground">{activeTool?.shortcut}</kbd>
              </p>
            </Collapsible>
            {selected && (
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-2">
                <span className="text-xs text-muted-foreground">
                  {selected.brush ? 'Nét cọ mờ' : selected.kind === 'number' ? `Số ${selected.number}` : toolOptions.find(({ id }) => id === selected.kind)?.label}
                </span>
                {(selected.kind === 'text' || selected.kind === 'number') && (
                  <Button type="button" variant="ghost" size="sm"
                    onClick={() => selected.kind === 'number' ? openNumberEdit(selected) : openTextEdit(selected)}>
                    Sửa
                  </Button>
                )}
                <Button type="button" variant="ghost" size="sm" onClick={deleteSelected}
                  aria-keyshortcuts="Delete Backspace" className="text-destructive">
                  <X aria-hidden="true" /> Xóa <kbd className="ml-1 text-xs">Del</kbd>
                </Button>
              </div>
            )}
            {selected?.kind === 'text' && (
              <dl className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <dt>Màu chữ</dt>
                  <dd className="flex items-center gap-1.5">
                    <span aria-hidden="true" className="size-3 rounded-full border border-border"
                      style={{ backgroundColor: selected.color }} />
                    {selected.color.toUpperCase()}
                  </dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt>Cỡ chữ</dt><dd>{Math.round(selected.size)} px</dd>
                </div>
              </dl>
            )}
            {selected?.kind === 'blur' && (
              <div className="mb-4">
                <Slider key={selected.id} label={selected.brush ? "Mức làm mờ nét cọ đã chọn" : "Mức làm mờ vùng đã chọn"}
                  min={sizeOptions.blur.min} max={sizeOptions.blur.max}
                  value={blurDraft?.item === selected ? blurDraft.size : selected.size}
                  onValueChange={(value) => {
                    if (annotationsRef.current.includes(selected)) setBlurDraft({ item: selected, size: value })
                  }}
                  onPointerCancel={() => setBlurDraft(null)}
                  onLostPointerCapture={() => setBlurDraft(null)}
                  onValueCommit={(value) => {
                    setBlurDraft(null)
                    if (value === selected.size || !annotationsRef.current.includes(selected)) return
                    commit(annotationsRef.current.map((item) => item === selected ? { ...item, size: value } : item))
                  }} />
              </div>
            )}
            {drawingTool && sizeOption ? (
              <div className="grid gap-4 sm:max-lg:grid-cols-2">
                {drawingTool === 'blur' && (
                  <>
                    <div className="flex flex-wrap gap-1" role="group" aria-label="Chế độ làm mờ">
                      <Button type="button" size="sm" variant={blurMode === 'rectangle' ? 'secondary' : 'ghost'}
                        aria-pressed={blurMode === 'rectangle'} onClick={() => setBlurMode('rectangle')}>
                        Vùng chữ nhật
                      </Button>
                      <Button type="button" size="sm" variant={blurMode === 'brush' ? 'secondary' : 'ghost'}
                        aria-pressed={blurMode === 'brush'} onClick={() => setBlurMode('brush')}>
                        Cọ mờ
                      </Button>
                    </div>
                    {brushActive && <Slider label={`Kích thước cọ · ${brushDiameter} px`} min={8} max={240}
                      value={brushDiameter} onValueChange={setBrushDiameter} />}
                  </>
                )}
                {drawingTool !== 'blur' && (
                  <ColorPalette
                    color={drawingTool === 'text' ? textColor : color}
                    onChange={drawingTool === 'text' ? setTextColor : setColor}
                    label={drawingTool === 'text' ? 'Màu chữ mới' : 'Màu chú thích'}
                  />
                )}
                <Slider label={`${drawingTool === 'blur' && selected?.kind === 'blur' ? (brushActive ? 'Mức mờ nét cọ mới' : 'Mức mờ vùng mới') : drawingTool === 'text' && selected?.kind === 'text' ? 'Cỡ chữ mới' : sizeOption.label} · ${size} px`} min={sizeOption.min} max={sizeOption.max}
                  value={size} onValueChange={(value) => setToolSizes((current) => ({ ...current, [drawingTool]: value }))} />
                {tool === 'number' && (
                  <>
                    <Switch label="Tự tăng số" checked={autoNumber} onCheckedChange={setAutoNumber} />
                    <div className="grid min-w-0 gap-2 sm:max-lg:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <Label htmlFor="annotation-next-number">Số tiếp theo</Label>
                        <span className="text-xs text-muted-foreground">Xem trước</span>
                      </div>
                      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-1.5">
                        <Button type="button" variant="outline" size="icon" aria-label="Giảm số"
                          disabled={previousNumber === null} onClick={() => {
                            if (previousNumber !== null) updateNumbering(previousNumber)
                          }}><Minus aria-hidden="true" /></Button>
                        <Input id="annotation-next-number" type="text" value={nextNumber}
                          aria-invalid={!validNextNumber}
                          aria-describedby={validNextNumber ? undefined : 'annotation-number-error'}
                          className="text-center font-semibold tabular-nums"
                          onChange={(event) => updateNumbering(event.target.value)} />
                        <Button type="button" variant="outline" size="icon" aria-label="Tăng số"
                          disabled={nextPreviewNumber === null} onClick={() => {
                            if (nextPreviewNumber !== null) updateNumbering(nextPreviewNumber)
                          }}><Plus aria-hidden="true" /></Button>
                      </div>
                      {!validNextNumber && (
                        <p id="annotation-number-error" className="text-xs text-destructive">Nhập số hoặc chữ cùng kiểu hoa/thường, ví dụ 1.1a, 2B, A.</p>
                      )}
                      <Card className="gap-0 overflow-hidden bg-muted/30 py-0 shadow-none">
                        {validNextNumber && nextPreviewNumber !== null ? (
                          <>
                            <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:16px_16px] px-3 py-3">
                              <NumberBadgePreview value={nextNumber} color={color} size={size} label="Sắp đặt" />
                              <span className="grid justify-items-center gap-1 text-muted-foreground" aria-hidden="true">
                                <span className="text-sm font-semibold">{autoNumber ? '+1' : '='}</span>
                                <ArrowRight className="size-6" strokeWidth={2.5} />
                              </span>
                              <NumberBadgePreview value={autoNumber ? nextPreviewNumber : nextNumber} color={color} size={size} label="Kế tiếp" outlined />
                            </div>
                            <div className="flex items-start justify-between gap-2 border-t border-border bg-background/60 px-3 py-2 text-xs">
                              <span className="min-w-0 break-all text-muted-foreground">
                                {autoNumber ? 'Tự tăng:' : 'Giữ nguyên:'} {nextNumber} → {autoNumber ? nextPreviewNumber : nextNumber}
                              </span>
                              <span className="shrink-0 tabular-nums text-muted-foreground">{size} px</span>
                            </div>
                          </>
                        ) : (
                          <p className="p-4 text-center text-xs text-muted-foreground">Nhập giá trị hợp lệ để xem trước.</p>
                        )}
                      </Card>
                    </div>
                  </>
                )}
                {tool === 'rectangle' && (
                  <Slider label={`Độ đậm nền · ${Math.round(fillOpacity * 100)}%`} max={40}
                    value={Math.round(fillOpacity * 100)} onValueChange={(value) => setFillOpacity(value / 100)} />
                )}
              </div>
            ) : null}
          </aside>
        )}
        <div className="flex min-h-0 min-w-0 flex-col bg-muted/60">
          <div className="relative min-h-0 flex-1">
            <section ref={stageRef} tabIndex={tool === 'hand' ? 0 : undefined} aria-label="Vùng xem ảnh" className="absolute inset-0 flex overflow-auto p-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring [scrollbar-gutter:stable_both-edges]" onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy' }} onDrop={(event) => { event.preventDefault(); acceptFiles(event.dataTransfer.files) }}>
              {image ? <div className="relative m-auto flex shrink-0 items-center justify-center shadow-sm" style={{ width: displayWidth, height: displayHeight }}>
                <canvas ref={canvasRef} tabIndex={-1} width={displayWidth} height={displayHeight} style={{ width: displayWidth, height: displayHeight, touchAction: 'none', cursor: isPanning ? 'grabbing' : tool === 'hand' ? 'grab' : brushActive ? 'none' : tool === 'select' ? selectedId ? 'move' : 'default' : 'crosshair' }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onLostPointerCapture={onPointerUp}
                  onPointerLeave={() => { if (brushCursorRef.current) brushCursorRef.current.hidden = true }} onDoubleClick={onDoubleClick} aria-label="Vùng ảnh để chú thích" />
                {brushActive && <span ref={brushCursorRef} hidden aria-hidden="true"
                  className="pointer-events-none absolute -translate-1/2 rounded-full border border-white ring-1 ring-black/70"
                  style={{ width: brushDiameter * scale, height: brushDiameter * scale }} />}
              </div> : (
                <EmptyState className="m-auto w-full max-w-xl rounded-xl border border-dashed border-border bg-background"
                  icon={<ImagePlus />} title="Thả ảnh vào đây để bắt đầu"
                  description="Kéo thả hoặc dán ảnh (Ctrl/⌘ + V), thêm chú thích rồi copy hoặc tải ảnh."
                  action={
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button type="button" onClick={() => inputRef.current?.click()}><Upload /> Chọn ảnh từ thiết bị</Button>
                      <AnnotatorHelp />
                    </div>
                  }
                />
              )}
            </section>
          </div>
          {image && <div className="flex shrink-0 items-center justify-center gap-1 border-t border-border bg-background px-2 py-1">
            <Tooltip side="top" trigger={<Button variant="ghost" size="icon-sm" aria-label="Thu nhỏ" onClick={() => setZoom((value) => Math.max(0.25, Math.round((value - 0.1) * 100) / 100))}><ZoomOut size={16} /></Button>}>Thu nhỏ</Tooltip>
            <Tooltip side="top" trigger={<Button type="button" variant="ghost" size="sm" className="min-w-14 tabular-nums" onClick={() => setZoom(1)} aria-label={`Mức thu phóng ${Math.round(zoom * 100)}%. Khớp ảnh vào khung`}>{Math.round(zoom * 100)}%</Button>}>Khớp ảnh vào khung</Tooltip>
            <Tooltip side="top" trigger={<Button variant="ghost" size="icon-sm" aria-label="Phóng to" onClick={() => setZoom((value) => Math.min(3, Math.round((value + 0.1) * 100) / 100))}><ZoomIn size={16} /></Button>}>Phóng to</Tooltip>
            <span className="mx-1 h-5 w-px bg-border" />
            <span className="px-1.5 text-[11px] text-muted-foreground">{image.naturalWidth} × {image.naturalHeight}</span>
          </div>}
        </div>
      </div>
      <Dialog open={imageDialogOpen} onOpenChange={(open) => { if (!open) closeImageDialog() }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          const target = openImageButtonRef.current ?? canvasRef.current
          target?.focus({ preventScroll: true })
        }}
        title={pendingImage ? 'Thay ảnh hiện tại?' : 'Mở ảnh mới'}
        description={pendingImage
          ? 'Thay ảnh sẽ xóa chú thích và lịch sử hoàn tác của ảnh hiện tại.'
          : 'Chọn ảnh từ thiết bị hoặc dán ảnh ngay trong hộp thoại bằng Ctrl/⌘ + V.'}
        actions={
          <>
            <DialogClose asChild><Button type="button" variant="outline">Hủy</Button></DialogClose>
            {pendingImage ? (
              <Button type="button" variant="destructive" onClick={() => applyImage(pendingImage)}>Thay ảnh</Button>
            ) : (
              <Button type="button" onClick={() => inputRef.current?.click()}><Upload /> Chọn ảnh từ thiết bị</Button>
            )}
          </>
        }>
        {pendingImage && <p className="break-all text-sm text-muted-foreground">Ảnh mới: {pendingImage.name}</p>}
      </Dialog>
      <Dialog open={textEditor !== null} onOpenChange={(open) => { if (!open) setTextEditor(null) }}
        onCloseAutoFocus={(event) => {
          if (!canvasRef.current) return
          event.preventDefault()
          canvasRef.current.focus({ preventScroll: true })
        }}
        className="max-h-[calc(100dvh-2rem)] overflow-y-auto"
        title={textEditor?.mode === 'edit' ? 'Sửa văn bản' : 'Chèn văn bản'}
        description="Nhấn Enter để xuống dòng. Dùng Ctrl hoặc ⌘ + Enter để xác nhận."
        actions={
          <>
            <DialogClose asChild><Button type="button" variant="outline">Hủy</Button></DialogClose>
            <Button type="submit" form="annotation-text-form" disabled={!textEditor?.value.trim()}>
              {textEditor?.mode === 'edit' ? 'Lưu thay đổi' : 'Chèn văn bản'}
            </Button>
          </>
        }>
        <form id="annotation-text-form" className="grid gap-4" onSubmit={(event) => { event.preventDefault(); saveText() }}>
          <Textarea label="Nội dung" rows={4} value={textEditor?.value ?? ''}
            className="min-h-24 max-h-[30dvh] resize-y"
            onChange={(event) => {
              const value = event.target.value
              setTextEditor((current) => current ? { ...current, value } : null)
            }}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' || (!event.ctrlKey && !event.metaKey) || event.nativeEvent.isComposing) return
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }} />
          {textEditor && (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <p className="text-sm font-medium">Màu chữ</p>
                <ColorPalette label="Màu chữ" color={textEditor.item.color}
                  onChange={(value) => setTextEditor((current) => current
                    ? { ...current, item: { ...current.item, color: value } }
                    : null)} />
              </div>
              <Slider label={`Cỡ chữ · ${Math.round(textEditor.item.size)} px`}
                min={sizeOptions.text.min} max={textEditor.maxSize}
                value={textEditor.item.size}
                onValueChange={(value) => setTextEditor((current) => current
                  ? { ...current, item: { ...current.item, size: value } }
                  : null)} />
            </div>
          )}
        </form>
      </Dialog>
      <Dialog open={numberEditor !== null} onOpenChange={(open) => { if (!open) setNumberEditor(null) }}
        onCloseAutoFocus={(event) => {
          if (!canvasRef.current) return
          event.preventDefault()
          canvasRef.current.focus({ preventScroll: true })
        }}
        title="Sửa số thứ tự"
        description="Nhập số hoặc chữ, ví dụ 1, 1.1, 1.1a, 2B hoặc A."
        actions={
          <>
            <DialogClose asChild><Button type="button" variant="outline">Hủy</Button></DialogClose>
            <Button type="submit" form="annotation-number-form" disabled={!validEditedNumber}>Lưu thay đổi</Button>
          </>
        }>
        <form id="annotation-number-form" onSubmit={(event) => { event.preventDefault(); saveNumber() }}>
          <Input label="Số thứ tự" type="text" required value={numberEditor?.value ?? ''}
            error={numberEditor && !validEditedNumber ? 'Nhập số hoặc chữ cùng kiểu hoa/thường, ví dụ 1.1a, 2B, A.' : undefined}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              const value = event.target.value
              setNumberEditor((current) => current ? { ...current, value } : null)
            }} />
        </form>
      </Dialog>
      <Toaster duration={2600} />
      <div className="sr-only" aria-live="polite">Đã đặt {numberItems.length} số trên ảnh</div>
      </main>
      </TooltipProvider>
    </div>
  )
}
