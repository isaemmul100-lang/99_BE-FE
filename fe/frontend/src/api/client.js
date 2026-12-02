import axios from 'axios'

class ApiError extends Error {
  constructor(message, { cause, data, status } = {}) {
    super(message, { cause })
    this.name = 'ApiError'
    this.status = status ?? null
    this.data = data ?? null
  }
}

const client = axios.create({
  baseURL: '/api',
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) {
      return Promise.reject(error)
    }

    const responseData = error.response?.data
    const message =
      responseData?.message ??
      (error.code === 'ECONNABORTED' ? '서버 응답이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.' : error.message) ??
      '서버 요청을 완료하지 못했습니다.'

    return Promise.reject(
      new ApiError(message, {
        cause: error,
        data: responseData,
        status: error.response?.status,
      }),
    )
  },
)

function unwrapApiResponse(response) {
  const responseBody = response.data

  if (responseBody == null || responseBody === '') {
    return null
  }

  if (
    typeof responseBody === 'object' &&
    Object.prototype.hasOwnProperty.call(responseBody, 'data')
  ) {
    return responseBody.data
  }

  return responseBody
}

function toApiPage(page) {
  const numericPage = Number(page)

  if (!Number.isInteger(numericPage) || numericPage < 1) {
    return 0
  }

  return numericPage - 1
}

function normalizePageResponse(pageData) {
  if (pageData == null || typeof pageData !== 'object') {
    return pageData
  }

  const apiPage = Number(pageData.page)

  return {
    ...pageData,
    page: Number.isInteger(apiPage) ? apiPage + 1 : 1,
  }
}

export { ApiError, normalizePageResponse, toApiPage, unwrapApiResponse }
export default client
