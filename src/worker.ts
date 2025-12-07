import resolveWebfinger from './utils/webfinger'
import resolveWkd from './utils/wkd'

export default {
  async fetch(request, env, ctx): Promise<Response> {
    return handleRequest(request).catch(
      (err) => new Response(err.stack, { status: 500 }),
    )
  },
} satisfies ExportedHandler<Env>

async function handleRequest(request: Request): Promise<Response> {
  switch (new URL(request.url).hostname) {
    case 'outv.im':
      return resolveWebfinger(request.url)
    case 'openpgpkey.outv.im':
      return resolveWkd(request)
  }
  return new Response(null, {
    status: 400,
  })
}
