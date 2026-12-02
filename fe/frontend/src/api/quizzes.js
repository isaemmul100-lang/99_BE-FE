import client, { unwrapApiResponse } from './client.js'
import { getPosts } from './posts.js'

async function getQuizzes(postId, { signal } = {}) {
  const response = await client.get(`/posts/${postId}/quizzes`, { signal })
  return unwrapApiResponse(response)
}

async function generateQuizzes(postId, questionCount, { signal } = {}) {
  const response = await client.post(
    `/posts/${postId}/quizzes`,
    questionCount,
    {
      headers: { 'Content-Type': 'application/json' },
      signal,
    },
  )
  return unwrapApiResponse(response)
}

async function gradeQuiz(quizId, answer, { signal } = {}) {
  const response = await client.post(`/quizzes/${quizId}/grade`, answer, {
    headers: { 'Content-Type': 'application/json' },
    signal,
  })
  return unwrapApiResponse(response)
}

async function getQuizCollection({ signal, size = 100 } = {}) {
  const postsPage = await getPosts({ page: 1, size, signal })
  const posts = Array.isArray(postsPage?.items) ? postsPage.items : []
  const results = await Promise.all(
    posts.map(async (post) => {
      try {
        const quizzes = await getQuizzes(post.id, { signal })
        return (Array.isArray(quizzes) ? quizzes : []).map((quiz) => ({ ...quiz, post }))
      } catch (error) {
        if (signal?.aborted) throw error
        return []
      }
    }),
  )

  return {
    items: results.flat().sort((left, right) => {
      const leftTime = Date.parse(left.createdAt ?? '') || 0
      const rightTime = Date.parse(right.createdAt ?? '') || 0
      return rightTime - leftTime
    }),
    totalPosts: Number(postsPage?.totalElements) || posts.length,
  }
}

export { generateQuizzes, getQuizCollection, getQuizzes, gradeQuiz }
