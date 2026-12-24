import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createMediaHandler, mediaPath } from './media.ts'
import { resolveSaverApi } from './media/adapters/saverapi.ts'
import { parseMediaUrl } from '../src/lib/media.ts'

const endpoint = `https://lab.example.com${mediaPath}`
const source = 'https://www.tiktok.com/@beu-lab/video/1'
const fixture = { error: false, hosting: 'tiktok', caption: '  ', type: 'video', download_url: 'https://media.example.org/example.mp4' }

function post(data: object, headers: Record<string, string> = {}) {
  return new Request(endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(data),
  })
}

test('platform matching resolves aliases and strips tracking while preserving post identity', () => {
  assert.equal(parseMediaUrl('http://threads.net/@beu/post/1')?.platform, 'threads')
  assert.equal(parseMediaUrl('https://player.vimeo.com/video/1')?.platform, 'vimeo')
  assert.equal(parseMediaUrl('https://www.youtube.com/watch?v=abc&utm_source=sample#fragment')?.url, 'https://www.youtube.com/watch?v=abc')
  assert.equal(parseMediaUrl('https://tiktok.com.example.org/post')?.platform, 'unknown')
  assert.equal(parseMediaUrl('https://user@tiktok.com/post'), null)
  assert.equal(parseMediaUrl('https://tiktok.com:8080/post'), null)
})

test('mock returns two local files and validates method, origin, URL and size', async () => {
  const handle = createMediaHandler({ MEDIA_PROVIDER: 'mock', MEDIA_ALLOWED_ORIGINS: 'https://preview.example.com' })
  const ip = '127.0.0.2'
  assert.equal((await handle(new Request(endpoint), ip)).status, 405)
  assert.equal((await handle(post({ url: source }, { Origin: 'https://other.example.com' }), ip)).status, 403)
  const preflight = await handle(new Request(endpoint, { method: 'OPTIONS', headers: { Origin: 'https://preview.example.com' } }), ip)
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), 'https://preview.example.com')
  for (const url of ['http://localhost/path', 'https://10.0.0.1', 'http://[::1]/', 'ftp://tiktok.com', 'https://tiktok.com.other.example']) {
    assert.equal((await handle(post({ url }), ip)).status, 400)
  }
  assert.equal((await handle(post({ url: 'x'.repeat(9000) }), ip)).status, 413)
  const response = await handle(post({ url: source }), ip)
  assert.equal(response.status, 200)
  const data = await response.json()
  assert.equal(data.media.length, 2)
  assert(data.media.every(({ url }: { url: string }) => url.startsWith('/media-demo/')))
})

test('SaverAPI uses the fixed upstream with a server-only key and normalizes supported media', async () => {
  const request = { url: source, platform: 'tiktok' }
  for (const type of ['video', 'image', 'audio']) {
    const result = await resolveSaverApi(request, 'test-key', async (input, init) => {
      const url = new URL(String(input))
      assert.equal(url.origin + url.pathname, 'https://saverapi.net/api/all-in-one-downloader-api')
      assert.equal(url.searchParams.get('url'), source)
      assert.equal(new Headers(init?.headers).get('x-api-key'), 'test-key')
      assert.equal(init?.redirect, 'error')
      return Response.json({ ...fixture, hosting: 'twitter', type, download_url: 'https://media.example.org/file' })
    })
    assert.equal(result.platform, 'x')
    assert.equal(result.title, 'X · Bài đăng')
    assert.equal(result.media[0].type, type)
    assert(!JSON.stringify(result).includes('test-key'))
  }
})

test('concurrent requests and tracking aliases share a result; refresh and rate limit apply on upstream calls', async () => {
  let calls = 0
  const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key', MEDIA_RATE_LIMIT: '2' }, {
    fetcher: async () => {
      calls++
      await new Promise<void>((resolve) => setTimeout(resolve, 10))
      return Response.json(fixture)
    },
  })
  const ip = '127.0.0.2'
  const hit = (url = source, refresh = false) => handle(post({ url, authorized: true, refresh }), ip)
  assert.equal((await handle(post({ url: source }), ip)).status, 403)
  const results = await Promise.all([hit(), hit(`${source}?utm_source=share`), hit()])
  assert(results.every((response) => response.status === 200))
  assert.equal((await hit()).headers.get('Cache-Control'), 'no-store')
  assert.equal(calls, 1)
  assert.equal((await hit(source, true)).status, 200)
  assert.equal(calls, 2)
  const denied = await hit(source, true)
  assert.equal(denied.status, 429)
  assert.equal(denied.headers.get('Retry-After'), '60')
  assert.equal((await hit()).status, 200)
  assert.equal(calls, 2)
})

test('expired signed links and errors are never cached', async () => {
  let calls = 0
  const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key' }, {
    fetcher: async () => Response.json(++calls === 1 ? { ...fixture, error: true }
      : { ...fixture, download_url: `https://media.example.org/file.mp4?expires=${Math.floor(Date.now() / 1000)}` }),
  })
  for (const expected of [422, 200, 200]) {
    assert.equal((await handle(post({ url: source, authorized: true }), 'test')).status, expected)
  }
  assert.equal(calls, 3)
})

test('HTTP and malformed upstream responses produce stable, sanitized error codes', async () => {
  const cases = [
    [400, 400, 'invalid_url'], [401, 503, 'provider_config'], [402, 402, 'provider_credits'],
    [403, 503, 'provider_plan'], [429, 429, 'provider_rate_limit'], [504, 504, 'provider_timeout'],
  ] as const
  for (const [upstream, expected, code] of cases) {
    const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key' }, {
      fetcher: async () => Response.json({ detail: 'private upstream diagnostic' }, {
        status: upstream, headers: { 'Retry-After': '120' },
      }),
    })
    const result = await handle(post({ url: source, authorized: true }), 'test')
    assert.equal(result.status, expected)
    const payload = await result.json()
    assert.equal(payload.code, code)
    assert(!payload.error.includes('private upstream diagnostic'))
    assert.equal(result.headers.get('Retry-After'), upstream === 429 ? '120' : null)
  }
  for (const [url, type] of [['javascript:alert(1)', 'video'], ['https://localhost', 'image'], [null, 'video'], ['https://media.example.org/file', 'html']]) {
    const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key' }, {
      fetcher: async () => Response.json({ ...fixture, download_url: url, type }),
    })
    assert.equal((await handle(post({ url: source, authorized: true }), 'test')).status, 422)
  }
  const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key' }, { fetcher: async () => new Response('not JSON') })
  assert.equal((await handle(post({ url: source, authorized: true }), 'test')).status, 502)
})

test('shared cache stores bounded success without reusing CORS headers', async () => {
  const entries = new Map<string, Response>()
  let calls = 0
  let limits = 0
  const handle = createMediaHandler({ SAVERAPI_KEY: 'test-key', MEDIA_ALLOWED_ORIGINS: 'https://preview.example.com' }, {
    cache: {
      match: async (key) => entries.get(String(key))?.clone(),
      put: async (key, response) => { entries.set(String(key), response.clone()) },
    },
    limit: async () => { limits++; return true },
    fetcher: async () => { calls++; return Response.json(fixture) },
  })
  const body = { url: source, authorized: true }
  const first = await handle(post(body, { Origin: 'https://preview.example.com' }), 'test')
  assert.equal(first.headers.get('Access-Control-Allow-Origin'), 'https://preview.example.com')
  assert.equal(entries.size, 1)
  const cached = entries.values().next().value!
  assert.equal(cached.headers.get('Cache-Control'), 'public, max-age=600')
  assert.equal(cached.headers.get('Access-Control-Allow-Origin'), null)
  const second = await handle(post(body, { Origin: 'https://lab.example.com' }), 'test')
  assert.equal(second.headers.get('Access-Control-Allow-Origin'), null)
  assert.deepEqual(await second.json(), await first.json())
  assert.equal(calls, 1)
  assert.equal(limits, 1)
})
