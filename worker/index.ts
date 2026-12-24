import { createMediaHandler, mediaPath } from '../server/media.ts'

type Env = Parameters<typeof createMediaHandler>[0] & {
  MEDIA_RATE_LIMITER: { limit(input: { key: string }): Promise<{ success: boolean }> }
}

let active: { env: Env; handler: ReturnType<typeof createMediaHandler> } | undefined

export default {
  fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== mediaPath) return new Response(null, { status: 404 })
    if (active?.env !== env) {
      type WorkerCacheStorage = CacheStorage & { default: Cache }
      active = {
        env,
        handler: createMediaHandler(env, {
          cache: (caches as WorkerCacheStorage).default,
          limit: async (ip) => (await env.MEDIA_RATE_LIMITER.limit({ key: ip })).success,
        }),
      }
    }
    return active.handler(request, request.headers.get('CF-Connecting-IP') ?? 'unknown')
  },
}
