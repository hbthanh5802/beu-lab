import type { IncomingMessage, ServerResponse } from 'node:http'
import { Buffer } from 'node:buffer'
import { createMediaHandler, maxRequestBytes, mediaPath } from './media.ts'

export function createNodeMediaHandler(env: Parameters<typeof createMediaHandler>[0], behindProxy = false) {
  const handle = createMediaHandler(env)

  return async (req: IncomingMessage, res: ServerResponse) => {
    try {
      const headers = new Headers()
      for (const [key, value] of Object.entries(req.headers)) {
        if (typeof value === 'string') headers.set(key, value)
        else if (Array.isArray(value)) headers.set(key, value.join(', '))
      }
      const chunks: Buffer[] = []
      if (req.method === 'POST') {
        let bytes = 0
        for await (const chunk of req.iterator({ destroyOnReturn: false })) {
          bytes += chunk.length
          if (bytes > maxRequestBytes) {
            headers.set('Content-Length', String(bytes))
            res.setHeader('Connection', 'close')
            break
          }
          chunks.push(chunk)
        }
      }
      const https = behindProxy && headers.get('X-Forwarded-Proto') === 'https'
      const request = new Request(`${https ? 'https' : 'http'}://${req.headers.host ?? 'localhost'}${mediaPath}`, {
        method: req.method, headers, body: req.method === 'POST' ? new Uint8Array(Buffer.concat(chunks)) : undefined,
      })
      const response = await handle(request, req.socket.remoteAddress ?? 'unknown')
      res.writeHead(response.status, Object.fromEntries(response.headers))
      res.end(Buffer.from(await response.arrayBuffer()))
    } catch {
      if (!res.headersSent) {
        res.writeHead(400, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
        res.end(JSON.stringify({ code: 'invalid_request', error: 'Yêu cầu không hợp lệ.' }))
      } else {
        res.destroy()
      }
    }
  }
}
