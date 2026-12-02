import client, {
  normalizePageResponse,
  toApiPage,
  unwrapApiResponse,
} from './client.js'

async function getPosts({ categoryId, page = 1, signal, size = 10 } = {}) {
  const response = await client.get('/posts', {
    params: {
      page: toApiPage(page),
      size,
      ...(categoryId == null || categoryId === '' ? {} : { categoryId }),
    },
    signal,
  })

  return normalizePageResponse(unwrapApiResponse(response))
}

async function getPost(postId, { signal } = {}) {
  const response = await client.get(`/posts/${postId}`, { signal })
  return unwrapApiResponse(response)
}

async function createPost(post, { signal } = {}) {
  const response = await client.post('/posts', post, { signal })
  return unwrapApiResponse(response)
}

async function updatePost(postId, post, { signal } = {}) {
  const response = await client.patch(`/posts/${postId}`, post, { signal })
  return unwrapApiResponse(response)
}

async function deletePost(postId, { signal } = {}) {
  const response = await client.delete(`/posts/${postId}`, { signal })
  return unwrapApiResponse(response)
}

async function summarizePost(postId, { signal } = {}) {
  const response = await client.post(`/posts/${postId}/summary`, null, {
    signal,
  })
  return unwrapApiResponse(response)
}

export {
  createPost,
  deletePost,
  getPost,
  getPosts,
  summarizePost,
  updatePost,
}
