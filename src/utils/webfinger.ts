const SRC_RESOURCE = 'acct:i@outv.im'
const DST_RESOURCE = 'acct:ov@mk.outv.im'

export default async function resolveWebfinger(
  strUrl: string,
): Promise<Response> {
  const url = new URL(strUrl)
  const requestedSubject = url.searchParams.get('resource')?.toLowerCase()
  if (requestedSubject === SRC_RESOURCE) {
    const originalWfRequest = await fetch(
      `https://mk.outv.im/.well-known/webfinger?resource=${DST_RESOURCE}`,
    )
    const originalWf: { subject: string } & unknown =
      await originalWfRequest.json()
    originalWf.subject = SRC_RESOURCE
    return new Response(JSON.stringify(originalWf), {
      headers: {
        ...originalWfRequest.headers,
        'Access-Control-Allow-Origin': '*',
      },
    })
  }

  return new Response(null, {
    status: 404,
  })
}
