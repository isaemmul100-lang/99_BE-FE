import client, { unwrapApiResponse } from './client.js'

async function getCategories({ signal } = {}) {
  const response = await client.get('/categories', { signal })
  return unwrapApiResponse(response)
}

export { getCategories }
