import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { createPost } from '../../api/posts.js'
import useAuth from '../../auth/useAuth.js'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import PostForm from '../../components/PostForm/PostForm.jsx'
import styles from './PostCreatePage.module.css'

function PostCreatePage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const submitControllerRef = useRef(null)
  const { user } = useAuth()

  useEffect(() => () => submitControllerRef.current?.abort(), [])

  async function handleSubmit(values) {
    if (isSubmitting) return

    const controller = new AbortController()
    submitControllerRef.current = controller
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const post = await createPost(values, { signal: controller.signal })
      navigate(`/posts/${post.id}`)
    } catch (error) {
      if (!controller.signal.aborted) {
        setSubmitError(error.message)
      }
    } finally {
      if (submitControllerRef.current === controller) {
        submitControllerRef.current = null
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <Link className={styles.backLink} to="/posts" aria-label="게시글 목록으로 돌아가기">←</Link>
        <div className={styles.headingGroup}>
          <p className="label2">콘텐츠 관리 · 게시글 작성 및 편집</p>
          <div className={styles.titleRow}>
            <h1 className="title2">새 게시글 작성</h1>
          </div>
        </div>
        <span className={`${styles.modeBadge} label2`}>신규 작성 (POST)</span>
      </header>

      {user ? <PostForm
          mode="create"
          isSubmitting={isSubmitting}
          submitError={submitError}
          onCancel={() => navigate('/posts')}
          onSubmit={handleSubmit}
        /> : <FeedbackState
          type="error"
          title="로그인 후 글을 작성할 수 있습니다"
          description="게시글 작성은 로그인한 회원만 이용할 수 있습니다."
          action={<Link className={`${styles.loginLink} label1`} to="/login">로그인하러 가기</Link>}
        />}
    </div>
  )
}

export default PostCreatePage
