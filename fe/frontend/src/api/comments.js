import client, {
  normalizePageResponse,
  toApiPage,
  unwrapApiResponse,
} from './client.js'

async function getComments(postId, { page = 1, signal, size = 10 } = {}) {
  const response = await client.get(`/posts/${postId}/comments`, {
    params: {
      page: toApiPage(page),
      size,
      sort: 'createdAt,desc',
    },
    signal,
  })

  return normalizePageResponse(unwrapApiResponse(response))
}

async function createComment(postId, comment, { signal } = {}) {
  const response = await client.post(`/posts/${postId}/comments`, comment, {
    signal,
  })
  return unwrapApiResponse(response)
}

async function updateComment(commentId, body, { signal } = {}) {
  const response = await client.patch(`/comments/${commentId}`, body, {
    headers: { 'Content-Type': 'application/json' },
    signal,
    transformRequest: [(data) => data],
  })
  return unwrapApiResponse(response)
}

async function deleteComment(commentId, { signal } = {}) {
  const response = await client.delete(`/comments/${commentId}`, { signal })
  return unwrapApiResponse(response)
}

export { createComment, deleteComment, getComments, updateComment }
