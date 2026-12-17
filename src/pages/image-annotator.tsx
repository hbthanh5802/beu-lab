import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react'
import {
  ChevronDown, CircleHelp, Clipboard, Crop, Download, EyeOff, ImagePlus,
  MousePointer2, MoveUpRight, Redo2, RotateCcw, Square, Type, Undo2, Upload, X, ZoomIn, ZoomOut,
} from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipProvider } from '@/components/ui/tooltip'
import { AlertDialog } from '@/components/ui/alert-dialog'
import { DropdownMenu } from '@/components/ui/dropdown-menu'
import { EmptyState } from '@/components/ui/empty-state'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Toaster } from '@/components/ui/sonner'
import { toast } from '@/components/ui/sonner-toast'
import { drawAnnotations, getAnnotationBounds, type Annotation, type AnnotationKind, type AnnotationTool } from '@/lib/image-annotation'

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
  { id: 'select', label: 'Chọn', shortcut: 'V', icon: MousePointer2 },
  { id: 'number', label: 'Thẻ số', shortcut: 'N', icon: CircleHelp },
  { id: 'rectangle', label: 'Khung', shortcut: 'R', icon: Square },
  { id: 'arrow', label: 'Mũi tên', shortcut: 'A', icon: MoveUpRight },
  { id: 'text', label: 'Văn bản', shortcut: 'T', icon: Type },
  { id: 'blur', label: 'Làm mờ', shortcut: 'B', icon: EyeOff },
  { id: 'mosaic', label: 'Mosaic', shortcut: 'M', icon: Crop },
]
const sizeOptions = {
  number: { label: 'Kích thước thẻ', initial: 28, min: 12, max: 64 },
  rectangle: { label: 'Độ dày viền', initial: 3, min: 1, max: 24 },
  arrow: { label: 'Độ dày nét', initial: 4, min: 1, max: 24 },
  text: { label: 'Cỡ chữ', initial: 28, min: 12, max: 64 },
  blur: { label: 'Mức làm mờ', initial: 28, min: 5, max: 64 },
  mosaic: { label: 'Độ dày viền', initial: 3, min: 1, max: 16 },
} satisfies Record<AnnotationKind, { label: string; initial: number; min: number; max: number }>

const shortcuts: Record<string, AnnotationTool> = { v: 'select', n: 'number', r: 'rectangle', a: 'arrow', t: 'text', b: 'blur', m: 'mosaic' }
const clone = (items: Annotation[]) => items.map((item) => ({ ...item }))
const uid = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`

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
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const dragRef = useRef<{ mode: 'draw' | 'move' | 'resize'; id: string; x: number; y: number; origin: Annotation; handle?: 'nw' | 'ne' | 'sw' | 'se' } | null>(null)
  const objectUrlRef = useRef<string | null>(null)
  const historyRef = useRef<{ undo: Annotation[][]; redo: Annotation[][] }>({ undo: [], redo: [] })
  const [image, setImage] = useState<HTMLImageElement | null>(null)
  const [fileName, setFileName] = useState('')
  const [annotations, setAnnotations] = useState<Annotation[]>([])
  const annotationsRef = useRef(annotations)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [tool, setTool] = useState<AnnotationTool>('select')
  const [color, setColor] = useState('#E53935')
  const [toolSizes, setToolSizes] = useState<Partial<Record<AnnotationKind, number>>>({})
  const drawingTool = tool === 'select' ? null : tool
  const sizeOption = drawingTool ? sizeOptions[drawingTool] : null
  const size = drawingTool ? toolSizes[drawingTool] ?? sizeOptions[drawingTool].initial : 0
  const [autoNumber, setAutoNumber] = useState(true)
  const [nextNumber, setNextNumber] = useState(1)
  const [fillOpacity, setFillOpacity] = useState(0)
  const [historyAvailability, setHistoryAvailability] = useState({ undo: 0, redo: 0 })
  const [zoom, setZoom] = useState(1)
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const [busy, setBusy] = useState(false)

  const commit = useCallback((next: Annotation[]) => {
    historyRef.current.undo.push(clone(annotationsRef.current))
    if (historyRef.current.undo.length > 80) historyRef.current.undo.shift()
    historyRef.current.redo = []
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
    annotationsRef.current = next
    setAnnotations(next)
  }, [])

  const loadFile = useCallback((file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      toast.error('Vui lòng chọn một tệp ảnh hợp lệ.')
      return
    }
    const url = URL.createObjectURL(file)
    const nextImage = new Image()
    nextImage.onload = () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = url
      imageRef.current = nextImage
      setImage(nextImage)
      setFileName(file.name || 'Ảnh đã dán')
      annotationsRef.current = []
      setAnnotations([])
      historyRef.current = { undo: [], redo: [] }
      setHistoryAvailability({ undo: 0, redo: 0 })
      setSelectedId(null)
      setNextNumber(1)
      setZoom(1)
    }
    nextImage.onerror = () => {
      URL.revokeObjectURL(url)
      toast.error('Không thể mở ảnh này trong trình duyệt.')
    }
    nextImage.src = url
  }, [])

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
    drawAnnotations(context, image, annotations, selectedId, scale)
  }, [image, annotations, selectedId, displayWidth, displayHeight, scale])

  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const files = Array.from(event.clipboardData?.items ?? [])
        .filter((item) => item.type.startsWith('image/'))
        .map((item) => item.getAsFile())
        .filter((item): item is File => Boolean(item))
      if (files.length) {
        event.preventDefault()
        loadFile(files[0])
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [loadFile])

  const undo = useCallback(() => {
    const previous = historyRef.current.undo.pop()
    if (!previous) return
    historyRef.current.redo.push(clone(annotationsRef.current))
    annotationsRef.current = previous
    setAnnotations(previous)
    setSelectedId(null)
    setNextNumber(Math.max(1, ...previous.filter((item) => item.kind === 'number').map((item) => (item.number ?? 0) + 1)))
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }, [])
  const redo = useCallback(() => {
    const next = historyRef.current.redo.pop()
    if (!next) return
    historyRef.current.undo.push(clone(annotationsRef.current))
    annotationsRef.current = next
    setAnnotations(next)
    setSelectedId(null)
    setNextNumber(Math.max(1, ...next.filter((item) => item.kind === 'number').map((item) => (item.number ?? 0) + 1)))
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }, [])

  const editText = useCallback((item: Annotation) => {
    const value = window.prompt(item.kind === 'number' ? 'Nhập số thứ tự' : 'Nhập nội dung văn bản', item.kind === 'number' ? String(item.number ?? 1) : item.text ?? '')
    if (value === null) return
    const updated = clone(annotationsRef.current).map((entry) => entry.id === item.id
      ? item.kind === 'number' ? { ...entry, number: Number.parseInt(value, 10) || 1 } : { ...entry, text: value }
      : entry)
    commit(updated)
  }, [commit])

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
      if (bounds && x >= bounds.left - 5 && x <= bounds.left + bounds.width + 5 && y >= bounds.top - 5 && y <= bounds.top + bounds.height + 5) return item
    }
    return null
  }

  const onPointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (!image || !canvasRef.current) return
    const point = pointFromEvent(event)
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
      const handle = corners.find((corner) => Math.hypot(point.x - corner.x, point.y - corner.y) < 14 / scale)
      dragRef.current = { mode: handle ? 'resize' : 'move', id: hit.id, x: point.x, y: point.y, origin: { ...hit }, handle: handle?.handle }
      return
    }
    if (tool === 'text') {
      const item: Annotation = { id: uid(), kind: 'text', x: point.x, y: point.y, width: 0, height: 0, color, size, text: 'Văn bản' }
      commit([...annotationsRef.current, item])
      setSelectedId(item.id)
      return
    }
    if (tool === 'number') {
      const item: Annotation = { id: uid(), kind: 'number', x: point.x, y: point.y, width: 0, height: 0, color, size, number: nextNumber }
      commit([...annotationsRef.current, item])
      if (autoNumber) setNextNumber((value) => value + 1)
      setSelectedId(item.id)
      return
    }
    const kind = tool as AnnotationKind
    const item: Annotation = { id: uid(), kind, x: point.x, y: point.y, width: 0, height: 0, color, size, fillOpacity: kind === 'rectangle' ? fillOpacity : 0 }
    dragRef.current = { mode: 'draw', id: item.id, x: point.x, y: point.y, origin: item }
    setSelectedId(item.id)
    setAnnotations((current) => {
      const next = [...current, item]
      annotationsRef.current = next
      return next
    })
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const point = pointFromEvent(event)
    const dx = point.x - drag.x
    const dy = point.y - drag.y
    const next = clone(annotationsRef.current).map((item) => {
      if (item.id !== drag.id) return item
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

  const onPointerUp = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    if (drag.mode === 'draw') {
      const result = annotationsRef.current.find((item) => item.id === drag.id)
      if (result && Math.abs(result.width) < 5 && Math.abs(result.height) < 5) {
        const filtered = annotationsRef.current.filter((item) => item.id !== drag.id)
        annotationsRef.current = filtered
        setAnnotations(filtered)
        setSelectedId(null)
        return
      }
    }
    historyRef.current.undo.push(clone(drag.mode === 'draw' ? annotationsRef.current.filter((item) => item.id !== drag.id) : annotationsRef.current.map((item) => item.id === drag.id ? drag.origin : item)))
    if (historyRef.current.undo.length > 80) historyRef.current.undo.shift()
    historyRef.current.redo = []
    setHistoryAvailability({ undo: historyRef.current.undo.length, redo: historyRef.current.redo.length })
  }

  const onDoubleClick = (event: ReactMouseEvent<HTMLCanvasElement>) => {
    const point = pointFromEvent(event)
    const hit = findHit(point.x, point.y)
    if (hit && (hit.kind === 'text' || hit.kind === 'number')) editText(hit)
  }

  const exportCanvas = useCallback((format: 'image/png' | 'image/jpeg') => {
    if (!image) return null
    const output = document.createElement('canvas')
    output.width = image.naturalWidth
    output.height = image.naturalHeight
    const context = output.getContext('2d')
    if (!context) return null
    if (format === 'image/jpeg') {
      context.fillStyle = '#ffffff'
      context.fillRect(0, 0, output.width, output.height)
    }
    context.drawImage(image, 0, 0)
    drawAnnotations(context, image, annotationsRef.current)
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
      if (event.defaultPrevented || event.isComposing || target?.closest('[role=dialog], [role=alertdialog], [role=menu], [role=slider]') || target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return
      const command = event.metaKey || event.ctrlKey
      if (command && event.key.toLowerCase() === 'z') { event.preventDefault(); if (event.shiftKey) redo(); else undo(); return }
      if (command && event.key.toLowerCase() === 'y') { event.preventDefault(); redo(); return }
      if ((event.key === 'Delete' || event.key === 'Backspace') && selectedId) { event.preventDefault(); deleteSelected(); return }
      if (!command && shortcuts[event.key.toLowerCase()]) setTool(shortcuts[event.key.toLowerCase()])
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [deleteSelected, redo, selectedId, undo])

  const onFileChange = (event: ChangeEvent<HTMLInputElement>) => acceptFiles(event.target.files ?? [])
  const selected = annotations.find((item) => item.id === selectedId)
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
                      <Button type="button" variant={tool === id ? 'secondary' : 'ghost'} size="sm"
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
                confirmLabel="Xóa tất cả" onConfirm={() => { commit([]); setSelectedId(null); setNextNumber(1) }}
                trigger={<ClearAnnotationsButton disabled={!annotations.length} />} />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1 sm:ml-auto" role="group" aria-label="Thao tác với ảnh">
              <span className="hidden max-w-32 truncate text-xs text-muted-foreground 2xl:inline" title={fileName}>{fileName}</span>
              <Button type="button" variant="ghost" size="sm" onClick={() => inputRef.current?.click()}><Upload /> Mở ảnh</Button>
              <Button type="button" size="sm" isLoading={busy} onClick={copyImage}><Clipboard /> Copy ảnh</Button>
              <DropdownMenu
                trigger={<Button type="button" variant="outline" size="sm"><Download /> Tải ảnh <ChevronDown /></Button>}
                items={[
                  { label: 'Tải PNG', onSelect: () => downloadImage('png') },
                  { label: 'Tải JPG', onSelect: () => downloadImage('jpg') },
                ]}
              />
            </div>
          </section>
        )}

      <div className={`grid min-h-0 flex-1 ${image ? 'grid-rows-[auto_minmax(12rem,1fr)] lg:grid-cols-[minmax(0,1fr)_17rem] lg:grid-rows-[minmax(0,1fr)]' : 'grid-rows-1'}`}>
        {image && (
          <aside aria-label="Tùy chỉnh công cụ" className="h-40 shrink-0 overflow-auto border-b border-border bg-background p-4 lg:order-2 lg:h-auto lg:border-b-0 lg:border-l">
            <h2 className="mb-4 text-sm font-semibold">{toolOptions.find(({ id }) => id === tool)?.label}</h2>
            {selected && (
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-2">
                <span className="text-xs text-muted-foreground">
                  {selected.kind === 'number' ? `Thẻ số ${selected.number}` : toolOptions.find(({ id }) => id === selected.kind)?.label}
                </span>
                <Button type="button" variant="ghost" size="sm" onClick={deleteSelected}
                  aria-keyshortcuts="Delete Backspace" className="text-destructive">
                  <X aria-hidden="true" /> Xóa <kbd className="ml-1 text-xs">Del</kbd>
                </Button>
              </div>
            )}
            {drawingTool && sizeOption ? (
              <div className="grid gap-4 sm:max-lg:grid-cols-2">
                <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Màu chú thích">
                  {palette.map((swatch) => (
                    <Button key={swatch.value} type="button" variant="ghost" size="icon-xs"
                      aria-label={swatch.name} aria-pressed={color === swatch.value} title={swatch.name}
                      className="aria-pressed:ring-2 aria-pressed:ring-ring"
                      onClick={() => setColor(swatch.value)}>
                      <span className="size-4 rounded-full border border-border" style={{ background: swatch.value }} />
                    </Button>
                  ))}
                  <Input aria-label="Màu tùy chỉnh" type="color" value={color}
                    onChange={(event) => setColor(event.target.value)} className="h-8 w-12 p-1" />
                </div>
                <Slider label={`${sizeOption.label} · ${size} px`} min={sizeOption.min} max={sizeOption.max}
                  value={size} onValueChange={(value) => setToolSizes((current) => ({ ...current, [drawingTool]: value }))} />
                {tool === 'number' && (
                  <>
                    <Switch label="Tự tăng số" checked={autoNumber} onCheckedChange={setAutoNumber} />
                    <Input label="Số tiếp theo" type="number" min={1} value={nextNumber}
                      onChange={(event) => setNextNumber(Math.max(1, Math.trunc(Number(event.target.value) || 1)))} />
                  </>
                )}
                {tool === 'rectangle' && (
                  <Slider label={`Độ đậm nền · ${Math.round(fillOpacity * 100)}%`} max={40}
                    value={Math.round(fillOpacity * 100)} onValueChange={(value) => setFillOpacity(value / 100)} />
                )}
              </div>
            ) : !selected && (
              <p className="text-sm text-muted-foreground">Chọn một chú thích trên ảnh để di chuyển, đổi kích thước hoặc xóa.</p>
            )}
          </aside>
        )}
        <div className="flex min-h-0 min-w-0 flex-col bg-muted/60">
          <div className="relative min-h-0 flex-1">
            <section ref={stageRef} className="absolute inset-0 flex overflow-auto p-6 [scrollbar-gutter:stable_both-edges]" onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy' }} onDrop={(event) => { event.preventDefault(); acceptFiles(event.dataTransfer.files) }}>
              {image ? <div className="m-auto flex shrink-0 items-center justify-center shadow-sm" style={{ width: displayWidth, height: displayHeight }}>
                <canvas ref={canvasRef} width={displayWidth} height={displayHeight} style={{ width: displayWidth, height: displayHeight, touchAction: 'none', cursor: tool === 'select' ? selectedId ? 'move' : 'default' : 'crosshair' }} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onDoubleClick={onDoubleClick} aria-label="Vùng ảnh để chú thích" />
              </div> : (
                <EmptyState className="m-auto w-full max-w-xl rounded-xl border border-dashed border-border bg-background"
                  icon={<ImagePlus />} title="Thả ảnh vào đây để bắt đầu"
                  description="Bạn cũng có thể dán ảnh bằng Ctrl+V hoặc ⌘V. Ảnh được xử lý ngay trên trình duyệt."
                  action={<Button type="button" onClick={() => inputRef.current?.click()}><Upload /> Chọn ảnh từ thiết bị</Button>}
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
      <Toaster duration={2600} />
      <div className="sr-only" aria-live="polite">{numberItems.length} thẻ số trên ảnh</div>
      </main>
      </TooltipProvider>
    </div>
  )
}
