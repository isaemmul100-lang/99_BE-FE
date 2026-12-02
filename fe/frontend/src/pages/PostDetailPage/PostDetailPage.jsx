import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { deletePost, getPost } from '../../api/posts.js'
import CommentSection from '../../components/CommentSection/CommentSection.jsx'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import MarkdownContent from '../../components/MarkdownContent/MarkdownContent.jsx'
import SummaryCard from '../../components/SummaryCard/SummaryCard.jsx'
import styles from './PostDetailPage.module.css'
import useAuth from '../../auth/useAuth.js'

function formatDateTime(value) {
  if (!value) return ''
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('ko-KR', {
      day: '2-digit', hour: '2-digit', hour12: false, minute: '2-digit', month: '2-digit', year: 'numeric',
    }).formatToParts(new Date(value)).map(({ type, value: partValue }) => [type, partValue]),
  )
  return `${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}`
}

function hasDifferentUpdateTime(createdAt, updatedAt) {
  if (!createdAt || !updatedAt) return false
  const createdTime = new Date(createdAt).getTime()
  const updatedTime = new Date(updatedAt).getTime()
  return Number.isFinite(createdTime) && Number.isFinite(updatedTime) && createdTime !== updatedTime
}

function getSafeUrl(value) {
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

function PostDetailPage() {
  const { postId } = useParams()
  const navigate = useNavigate()
  const numericPostId = Number(postId)
  const isValidPostId = Number.isSafeInteger(numericPostId) && numericPostId > 0
  const [requestVersion, setRequestVersion] = useState(0)
  const [request, setRequest] = useState({ data: null, error: '', key: '', status: 'loading' })
  const [isDeleting, setIsDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const deleteControllerRef = useRef(null)
  const { user } = useAuth()
  const requestKey = `${postId}:${requestVersion}`
  const isCurrentRequest = request.key === requestKey
  const post = isCurrentRequest ? request.data : null
  const status = isValidPostId && isCurrentRequest ? request.status : isValidPostId ? 'loading' : 'error'
  const errorMessage = isValidPostId
    ? isCurrentRequest ? request.error : ''
    : '게시글 ID는 1 이상의 정수여야 합니다.'
  const referenceUrl = post?.referenceUrl ? getSafeUrl(post.referenceUrl) : null
  const canEdit = Boolean(user && post && Number(user.id) === Number(post.author?.id))

  useEffect(() => () => deleteControllerRef.current?.abort(), [])

  useEffect(() => {
    if (!isValidPostId) return undefined
    const controller = new AbortController()

    getPost(numericPostId, { signal: controller.signal })
      .then((data) => setRequest({ data, error: '', key: requestKey, status: 'success' }))
      .catch((error) => {
        if (!controller.signal.aborted) setRequest({ data: null, error: error.message, key: requestKey, status: 'error' })
      })

    return () => controller.abort()
  }, [isValidPostId, numericPostId, requestKey])

  async function handleDelete() {
    if (!canEdit) {
      setDeleteError('게시글 작성자만 삭제할 수 있습니다.')
      return
    }
    if (isDeleting || !window.confirm('이 게시글을 삭제하시겠습니까?')) return
    const controller = new AbortController()
    deleteControllerRef.current = controller
    setIsDeleting(true)
    setDeleteError('')

    try {
      await deletePost(numericPostId, { signal: controller.signal })
      navigate('/posts')
    } catch (error) {
      if (!controller.signal.aborted) setDeleteError(error.message)
    } finally {
      if (deleteControllerRef.current === controller) {
        deleteControllerRef.current = null
        setIsDeleting(false)
      }
    }
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <p className="label1"><Link to="/posts">← 게시글 목록</Link> / 게시글 상세</p>
        {post && (
          <div className={styles.pageActions}>
            <Link className={styles.quizLink} to={`/posts/${postId}/quizzes`}>연계 퀴즈 풀기 / 생성</Link>
            {canEdit && <Link className={styles.editLink} to={`/posts/${postId}/edit`}>수정</Link>}
            {canEdit && <button className={styles.deleteButton} type="button" onClick={handleDelete} disabled={isDeleting}>{isDeleting ? '삭제 중…' : '삭제'}</button>}
          </div>
        )}
      </header>

      {deleteError && <p className={`${styles.deleteError} label1`} role="alert">{deleteError}</p>}

      {status === 'loading' && <FeedbackState type="loading" title="게시글을 불러오는 중입니다" />}
      {status === 'error' && <FeedbackState type="error" title="게시글을 불러오지 못했습니다" description={errorMessage} action={isValidPostId ? <button className={styles.retryButton} type="button" onClick={() => setRequestVersion((version) => version + 1)}>다시 시도</button> : <Link className={styles.retryButton} to="/posts">목록으로</Link>} />}

      {status === 'success' && post && (
        <div className={styles.layout}>
          <article className={styles.article}>
            <div className={styles.metaHeader}>
              <div className={styles.categoryGroup}>
                <span className={`${styles.category} label2`}>{post.category.name}</span>
              </div>
              <div className={`${styles.dates} caption1`}>
                <time dateTime={post.createdAt}>작성 {formatDateTime(post.createdAt)}</time>
                {hasDifferentUpdateTime(post.createdAt, post.updatedAt) && <time dateTime={post.updatedAt}>수정 {formatDateTime(post.updatedAt)}</time>}
              </div>
            </div>

            <h1 className="title1">{post.title}</h1>

            <div className={styles.author}>
              <span className={`${styles.avatar} headline1`} aria-hidden="true">{post.author.nickname.trim().charAt(0)}</span>
              <div>
                <div className={styles.authorName}>
                  <strong className="headline1">{post.author.nickname}</strong>
                </div>
              </div>
            </div>

            <div className={styles.content}>
              <MarkdownContent content={post.content} emptyMessage="본문이 없습니다." />
            </div>

            {post.referenceUrl && (
              <section className={styles.reference} aria-label="참고 자료 URL">
                <span className="caption1">참고 공식 문서 및 자료 (referenceUrl)</span>
                {referenceUrl ? (
                  <a className="headline2" href={referenceUrl} target="_blank" rel="noreferrer noopener">{post.referenceUrl}</a>
                ) : (
                  <span className="headline2">{post.referenceUrl}</span>
                )}
              </section>
            )}
          </article>

          <SummaryCard postId={numericPostId} />
          <div className={styles.comments}><CommentSection postId={numericPostId} /></div>
        </div>
      )}
    </div>
  )
}

export default PostDetailPage
