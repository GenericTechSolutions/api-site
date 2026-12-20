import products from '../../data/products.json' with { type: 'json' }

// Same paths and response shapes as course-api.com, which the store page was written against.
export const config = {
  path: ['/javascript-store-products', '/javascript-store-single-product'],
}

// Public, read-only data, so any site may fetch it.
const headers = { 'Access-Control-Allow-Origin': '*' }

export default (req: Request) => {
  const { pathname, searchParams } = new URL(req.url)

  if (pathname.startsWith('/javascript-store-products')) {
    const list = products.map(({ id, fields: { description, ...fields } }) => ({ id, fields }))
    return Response.json(list, { headers })
  }

  const product = products.find(({ id }) => id === searchParams.get('id'))
  return product
    ? Response.json(product, { headers })
    : Response.json({ error: 'Product not found' }, { status: 404, headers })
}
