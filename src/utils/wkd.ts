export default async function resolveWkd(request: Request): Promise<Response> {
  const url = new URL(request.url)

  url.hostname = 'outv.im'
  const result = await fetch(url, request)
  // Hide Netlify default 404
  if (result.status === 404) {
    return new Response(null, {
      status: 404,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    })
  }

  const resp = new Response(result.body, {
    headers: {
      ...result.headers,
      'Access-Control-Allow-Origin': '*',
    },
    status: result.status,
  })

  return resp
}
