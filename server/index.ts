import { createServer } from 'node:http'
import { createNodeMediaHandler } from './media-node.ts'

const handler = createNodeMediaHandler(process.env, true)
const port = Number(process.env.PORT ?? 8787)

createServer({ requestTimeout: 20_000 }, (req, res) => {
  if (req.url?.split('?')[0] === '/api/media/resolve') {
    void handler(req, res)
    return
  }
  res.writeHead(404).end()
}).listen(port, process.env.MEDIA_HOST ?? '127.0.0.1')
