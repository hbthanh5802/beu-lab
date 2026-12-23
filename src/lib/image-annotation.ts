export type AnnotationTool = 'select' | 'hand' | 'number' | 'rectangle' | 'arrow' | 'text' | 'blur' | 'mosaic'
export type AnnotationKind = Exclude<AnnotationTool, 'select' | 'hand'>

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
  number?: string | number
  fillOpacity?: number
  brush?: { diameter: number; points: ReadonlyArray<{ x: number; y: number }> }
}

export function isAnnotationNumber(value: string) {
  return value === value.trim() &&
    /^(?:[1-9][0-9]*(?:\.[0-9]+)?(?:[a-z]+|[A-Z]+)?|[a-z]+|[A-Z]+)$/.test(value)
}

export function incrementAnnotationNumber(value: string) {
  const suffix = value.match(/[a-zA-Z]+$/)?.[0]
  if (suffix) {
    const base = suffix === suffix.toUpperCase() ? 65 : 97
    const letters = suffix.split('')
    for (let i = letters.length - 1; i >= 0; i--) {
      const code = letters[i].charCodeAt(0)
      if (code < base + 25) {
        letters[i] = String.fromCharCode(code + 1)
        return value.slice(0, -suffix.length) + letters.join('')
      }
      letters[i] = String.fromCharCode(base)
    }
    return value.slice(0, -suffix.length) + String.fromCharCode(base) + letters.join('')
  }

  const parts = value.split('.')
  const last = parts[parts.length - 1]
  parts[parts.length - 1] = (BigInt(last) + 1n).toString().padStart(last.length, '0')
  return parts.join('.')
}

export function decrementAnnotationNumber(value: string): string | null {
  const suffix = value.match(/[a-zA-Z]+$/)?.[0]
  if (suffix) {
    const base = suffix === suffix.toUpperCase() ? 65 : 97
    const letters = suffix.split('')
    for (let i = letters.length - 1; i >= 0; i--) {
      const code = letters[i].charCodeAt(0)
      if (code > base) {
        letters[i] = String.fromCharCode(code - 1)
        return value.slice(0, -suffix.length) + letters.join('')
      }
      letters[i] = String.fromCharCode(base + 25)
    }
    return letters.length > 1
      ? value.slice(0, -suffix.length) + letters.slice(1).join('')
      : null
  }

  const parts = value.split('.')
  const last = parts[parts.length - 1]
  const number = BigInt(last)
  if (number <= (parts.length === 1 ? 1n : 0n)) return null
  const previous = (number - 1n).toString()
  parts[parts.length - 1] = last.startsWith('0') ? previous.padStart(last.length, '0') : previous
  return parts.join('.')
}

export function drawNumberBadge(context: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, label: string, outlined = false) {
  context.save()
  context.beginPath()
  const borderWidth = radius * 0.12
  context.arc(x, y, outlined ? radius - borderWidth / 2 : radius, 0, Math.PI * 2)
  context.fillStyle = outlined ? '#ffffff' : color
  context.fill()
  if (outlined) {
    context.lineWidth = borderWidth
    context.strokeStyle = color
    context.stroke()
  }
  context.fillStyle = outlined ? color : '#ffffff'
  const fontSize = Math.max(12, radius * 1.05)
  context.font = `700 ${fontSize}px Geist Variable, Arial, sans-serif`
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  const labelWidth = context.measureText(label).width
  if (labelWidth > radius * 1.7) {
    context.font = `700 ${fontSize * radius * 1.7 / labelWidth}px Geist Variable, Arial, sans-serif`
  }
  context.fillText(label, x, y + 0.5, radius * 1.7)
  context.restore()
}

export function getBlurBrushPath(item: Annotation) {
  const path = new Path2D()
  if (!item.brush) return path

  const radius = item.brush.diameter / 2
  let previous: { x: number; y: number } | undefined
  for (const point of item.brush.points) {
    const x = item.x + point.x
    const y = item.y + point.y
    path.moveTo(x + radius, y)
    path.arc(x, y, radius, 0, 2 * Math.PI)
    if (previous) {
      const dx = x - previous.x
      const dy = y - previous.y
      const length = Math.hypot(dx, dy)
      if (length > 0) {
        const nx = -dy / length * radius
        const ny = dx / length * radius
        // The circles and connecting polygon have the same winding so overlaps stay filled.
        path.moveTo(previous.x - nx, previous.y - ny)
        path.lineTo(x - nx, y - ny)
        path.lineTo(x + nx, y + ny)
        path.lineTo(previous.x + nx, previous.y + ny)
        path.closePath()
      }
    }
    previous = { x, y }
  }
  return path
}

const brushSamples = new WeakMap<HTMLImageElement, Map<number, HTMLCanvasElement>>()

function makeBlurSample(image: HTMLImageElement, size: number, x: number, y: number, width: number, height: number) {
  const sample = document.createElement('canvas')
  sample.width = Math.max(1, Math.ceil(width / size))
  sample.height = Math.max(1, Math.ceil(height / size))
  const context = sample.getContext('2d')
  if (!context) return null
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, x, y, width, height, 0, 0, sample.width, sample.height)
  return sample
}

const textLineSpacing = 1.25
const textLines = (item: Annotation) => (item.text ?? 'Văn bản').split(/\r\n?|\n/)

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
      drawNumberBadge(context, item.x, item.y, item.size, item.color, String(item.number ?? 1))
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
      textLines(item).forEach((line, index) => {
        context.fillText(line, item.x, item.y + index * item.size * textLineSpacing)
      })
    } else if (item.kind === 'blur' && item.brush) {
      const samples = brushSamples.get(image) ?? new Map<number, HTMLCanvasElement>()
      const cached = samples.get(item.size)
      const sample = cached ?? makeBlurSample(image, item.size, 0, 0, image.naturalWidth, image.naturalHeight)
      if (sample) {
        if (!cached) {
          if (samples.size >= 4) {
            const oldest = samples.keys().next().value
            if (oldest !== undefined) samples.delete(oldest)
          }
          samples.set(item.size, sample)
          brushSamples.set(image, samples)
        }
        context.clip(getBlurBrushPath(item))
        const bounds = getAnnotationBounds(context, item)
        context.clearRect(bounds.left, bounds.top, bounds.width, bounds.height)
        context.imageSmoothingEnabled = true
        context.drawImage(sample, 0, 0, image.naturalWidth, image.naturalHeight)
      }
    } else if (item.kind === 'blur') {
      const x = Math.max(0, Math.floor(left))
      const y = Math.max(0, Math.floor(top))
      const right = Math.min(image.naturalWidth, Math.ceil(left + width))
      const bottom = Math.min(image.naturalHeight, Math.ceil(top + height))
      if (right > x && bottom > y) {
        const sampleX = Math.max(0, x - item.size)
        const sampleY = Math.max(0, y - item.size)
        const sampleWidth = Math.min(image.naturalWidth, right + item.size) - sampleX
        const sampleHeight = Math.min(image.naturalHeight, bottom + item.size) - sampleY
        const sample = makeBlurSample(image, item.size, sampleX, sampleY, sampleWidth, sampleHeight)
        if (sample) {
          context.beginPath()
          context.rect(x, y, right - x, bottom - y)
          context.clip()
          // Replace the source pixels so transparency cannot reveal the original underneath.
          context.clearRect(x, y, right - x, bottom - y)
          context.imageSmoothingEnabled = true
          context.drawImage(sample, sampleX, sampleY, sampleWidth, sampleHeight)
        }
      }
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
  if (item.brush) {
    context.setLineDash([5 / scale, 4 / scale])
    context.strokeRect(bounds.left, bounds.top, bounds.width, bounds.height)
    context.restore()
    return
  }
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
  if (item.brush) {
    let minX = 0
    let minY = 0
    let maxX = 0
    let maxY = 0
    for (const point of item.brush.points) {
      minX = Math.min(minX, point.x)
      minY = Math.min(minY, point.y)
      maxX = Math.max(maxX, point.x)
      maxY = Math.max(maxY, point.y)
    }
    const radius = item.brush.diameter / 2
    return {
      left: item.x + minX - radius,
      top: item.y + minY - radius,
      width: maxX - minX + item.brush.diameter,
      height: maxY - minY + item.brush.diameter,
    }
  }
  if (item.kind === 'text') {
    context.save()
    context.font = `600 ${item.size}px Geist Variable, Arial, sans-serif`
    const lines = textLines(item)
    const width = lines.reduce((max, line) => Math.max(max, context.measureText(line).width), 24)
    context.restore()
    return { left: item.x, top: item.y, width, height: item.size * (1.35 + (lines.length - 1) * textLineSpacing) }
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
