import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getPost, updatePost } from '../../api/posts.js'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import PostForm from '../../components/PostForm/PostForm.jsx'
import styles from '../PostCreatePage/PostCreatePage.module.css'
import useAuth from '../../auth/useAuth.js'

function PostEditPage() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const numericPostId = Number(postId)
  const isValidPostId = Number.isSafeInteger(numericPostId) && numericPostId > 0
  const [request, setRequest] = useState({ data: null, error: '', status: 'loading' })
  const [requestVersion, setRequestVersion] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const loadControllerRef = useRef(null)
  const submitControllerRef = useRef(null)
  const { user } = useAuth()

  useEffect(() => () => {
    loadControllerRef.current?.abort()
    submitControllerRef.current?.abort()
  }, [])

  useEffect(() => {
    if (!isValidPostId) {
      return undefined
    }
    const controller = new AbortController()
    loadControllerRef.current = controller
    getPost(numericPostId, { signal: controller.signal })
      .then((data) => setRequest({ data, error: '', status: 'success' }))
      .catch((error) => {
        if (!controller.signal.aborted) setRequest({ data: null, error: error.message, status: 'error' })
      })
    return () => controller.abort()
  }, [isValidPostId, numericPostId, requestVersion])

  async function handleSubmit(values) {
    if (isSubmitting) return
    const controller = new AbortController()
    submitControllerRef.current = controller
    setIsSubmitting(true)
    setSubmitError('')
    try {
      await updatePost(numericPostId, values, { signal: controller.signal })
      navigate(`/posts/${numericPostId}`)
    } catch (error) {
      if (!controller.signal.aborted) setSubmitError(error.message)
    } finally {
      if (submitControllerRef.current === controller) {
        submitControllerRef.current = null
        setIsSubmitting(false)
      }
    }
  }

  function handleRetry() {
    setRequest({ data: null, error: '', status: 'loading' })
    setRequestVersion((version) => version + 1)
  }

  const post = request.data
  const status = isValidPostId ? request.status : 'error'
  const errorMessage = isValidPostId ? request.error : '게시글 ID는 1 이상의 정수여야 합니다.'
  const initialValues = post ? {
    categoryId: post.category?.id ?? '',
    content: post.content ?? '',
    referenceUrl: post.referenceUrl ?? '',
    title: post.title ?? '',
  } : null
  const canEdit = Boolean(user && post && Number(user.id) === Number(post.author?.id))

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <Link className={styles.backLink} to={isValidPostId ? `/posts/${postId}` : '/posts'} aria-label="게시글 상세로 돌아가기">←</Link>
        <div className={styles.headingGroup}>
          <p className="label2">콘텐츠 관리 · 게시글 편집</p>
          <div className={styles.titleRow}>
            <h1 className="title2">게시글 편집</h1>
          </div>
        </div>
        <span className={`${styles.modeBadge} label2`}>편집 모드</span>
      </header>

      {status === 'loading' && <FeedbackState type="loading" title="게시글을 불러오는 중입니다" />}
      {status === 'error' && (
        <FeedbackState
          type="error"
          title="게시글을 불러오지 못했습니다"
          description={errorMessage}
          action={isValidPostId ? <button className={styles.backLink} type="button" onClick={handleRetry}>다시 시도</button> : <Link className={styles.backLink} to="/posts">목록으로</Link>}
        />
      )}
      {request.status === 'success' && post && !canEdit && (
        <FeedbackState
          type="error"
          title="게시글을 수정할 권한이 없습니다"
          description={user ? '게시글 작성자만 수정할 수 있습니다.' : '로그인한 게시글 작성자만 수정할 수 있습니다.'}
          action={<Link className={styles.backLink} to={`/posts/${numericPostId}`}>게시글로 돌아가기</Link>}
        />
      )}
      {request.status === 'success' && post && initialValues && canEdit && (
        <PostForm
          mode="edit"
          initialValues={initialValues}
          isSubmitting={isSubmitting}
          submitError={submitError}
          onCancel={() => navigate(`/posts/${numericPostId}`)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  )
}

export default PostEditPage
