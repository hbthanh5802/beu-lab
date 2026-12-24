export class ResolveError extends Error {
  status: number
  code: string
  retryAfter?: number

  constructor(status: number, code: string, message: string, retryAfter?: number, options?: ErrorOptions) {
    super(message, options)
    this.status = status
    this.code = code
    this.retryAfter = retryAfter
  }
}

export async function readJson(body: ReadableStream<Uint8Array> | null, limit: number): Promise<Record<string, unknown>> {
  if (!body) throw new SyntaxError('Missing JSON body')
  const reader = body.getReader()
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let bytes = 0
  let value = ''
  try {
    for (;;) {
      const { done, value: chunk } = await reader.read()
      if (done) break
      bytes += chunk.byteLength
      if (bytes > limit) {
        void reader.cancel().catch(() => {})
        throw new RangeError('JSON body too large')
      }
      value += decoder.decode(chunk, { stream: true })
    }
    const data: unknown = JSON.parse(value + decoder.decode())
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new SyntaxError('Expected a JSON object')
    return data as Record<string, unknown>
  } finally {
    reader.releaseLock()
  }
}
