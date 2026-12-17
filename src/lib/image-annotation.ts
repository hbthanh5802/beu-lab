export type AnnotationTool = 'select' | 'number' | 'rectangle' | 'arrow' | 'text' | 'blur' | 'mosaic'
export type AnnotationKind = Exclude<AnnotationTool, 'select'>

export type Annotation = {
  id: string
  kind: AnnotationKind
  x: number
  y: number
  width: number
  height: number
  color: string
  size: number
  text?: string
  number?: number
  fillOpacity?: number
}

export function drawAnnotations(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  annotations: Annotation[],
  selectedId: string | null = null,
  scale = 1,
) {
  for (const item of annotations) {
    const left = Math.min(item.x, item.x + item.width)
    const top = Math.min(item.y, item.y + item.height)
    const width = Math.max(Math.abs(item.width), 1)
    const height = Math.max(Math.abs(item.height), 1)

    context.save()
    context.strokeStyle = item.color
    context.fillStyle = item.color
    context.lineWidth = item.size
    context.lineCap = 'round'
    context.lineJoin = 'round'

    if (item.kind === 'number') {
      const radius = item.size
      context.beginPath()
      context.arc(item.x, item.y, radius, 0, Math.PI * 2)
      context.fillStyle = item.color
      context.fill()
      context.fillStyle = '#ffffff'
      context.font = `700 ${Math.max(12, radius * 1.05)}px Geist Variable, Arial, sans-serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText(String(item.number ?? 1), item.x, item.y + 0.5)
    } else if (item.kind === 'rectangle') {
      if ((item.fillOpacity ?? 0) > 0) {
        context.globalAlpha = item.fillOpacity ?? 0
        context.fillRect(left, top, width, height)
        context.globalAlpha = 1
      }
      context.strokeRect(left, top, width, height)
    } else if (item.kind === 'arrow') {
      const endX = item.x + item.width
      const endY = item.y + item.height
      const angle = Math.atan2(item.height, item.width)
      const head = Math.max(12, item.size * 4)
      context.beginPath()
      context.moveTo(item.x, item.y)
      context.lineTo(endX, endY)
      context.stroke()
      context.beginPath()
      context.moveTo(endX, endY)
      context.lineTo(endX - head * Math.cos(angle - Math.PI / 6), endY - head * Math.sin(angle - Math.PI / 6))
      context.lineTo(endX - head * Math.cos(angle + Math.PI / 6), endY - head * Math.sin(angle + Math.PI / 6))
      context.closePath()
      context.fill()
    } else if (item.kind === 'text') {
      context.font = `600 ${item.size}px Geist Variable, Arial, sans-serif`
      context.textBaseline = 'top'
      context.fillText(item.text ?? 'Văn bản', item.x, item.y)
    } else if (item.kind === 'blur') {
      context.beginPath()
      context.rect(left, top, width, height)
      context.clip()
      context.filter = `blur(${Math.max(5, item.size)}px)`
      context.drawImage(image, left, top, width, height, left, top, width, height)
      context.filter = 'none'
      context.strokeStyle = `${item.color}cc`
      context.lineWidth = Math.max(1, item.size / 4)
      context.strokeRect(left, top, width, height)
    } else if (item.kind === 'mosaic') {
      const tiny = document.createElement('canvas')
      tiny.width = Math.max(1, Math.ceil(width / 12))
      tiny.height = Math.max(1, Math.ceil(height / 12))
      const tinyContext = tiny.getContext('2d')
      if (tinyContext) {
        tinyContext.imageSmoothingEnabled = true
        tinyContext.drawImage(image, left, top, width, height, 0, 0, tiny.width, tiny.height)
        context.imageSmoothingEnabled = false
        context.drawImage(tiny, 0, 0, tiny.width, tiny.height, left, top, width, height)
        context.imageSmoothingEnabled = true
      }
      context.strokeStyle = `${item.color}cc`
      context.lineWidth = Math.max(1, item.size / 4)
      context.strokeRect(left, top, width, height)
    }
    context.restore()
  }

  if (!selectedId) return
  const item = annotations.find((annotation) => annotation.id === selectedId)
  if (!item) return

  const bounds = getAnnotationBounds(context, item)
  if (!bounds) return
  const handleRadius = 5 / scale
  const points = [
    [bounds.left, bounds.top],
    [bounds.left + bounds.width, bounds.top],
    [bounds.left, bounds.top + bounds.height],
    [bounds.left + bounds.width, bounds.top + bounds.height],
  ]
  context.save()
  context.strokeStyle = '#2563eb'
  context.lineWidth = 1.5 / scale
  context.setLineDash([5 / scale, 4 / scale])
  context.strokeRect(bounds.left, bounds.top, bounds.width, bounds.height)
  context.setLineDash([])
  for (const [x, y] of points) {
    context.beginPath()
    context.arc(x, y, handleRadius, 0, Math.PI * 2)
    context.fillStyle = '#ffffff'
    context.fill()
    context.stroke()
  }
  context.restore()
}

export function getAnnotationBounds(context: CanvasRenderingContext2D, item: Annotation) {
  if (item.kind === 'text') {
    context.save()
    context.font = `600 ${item.size}px Geist Variable, Arial, sans-serif`
    const width = Math.max(24, context.measureText(item.text ?? 'Văn bản').width)
    context.restore()
    return { left: item.x, top: item.y, width, height: item.size * 1.35 }
  }
  if (item.kind === 'number') {
    return { left: item.x - item.size, top: item.y - item.size, width: item.size * 2, height: item.size * 2 }
  }
  return {
    left: Math.min(item.x, item.x + item.width),
    top: Math.min(item.y, item.y + item.height),
    width: Math.max(Math.abs(item.width), 16),
    height: Math.max(Math.abs(item.height), 16),
  }
}
