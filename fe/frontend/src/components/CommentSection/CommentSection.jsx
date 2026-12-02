import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import useAuth from '../../auth/useAuth.js'
import {
  createComment,
  deleteComment,
  getComments,
  updateComment,
} from '../../api/comments.js'
import FeedbackState from '../FeedbackState/FeedbackState.jsx'
import Pagination from '../Pagination/Pagination.jsx'
import styles from './CommentSection.module.css'

const pageSize = 10

function parsePage(value) {
  const number = Number(value)
  return Number.isInteger(number) && number > 0 ? number : 1
}

function formatDateTime(value) {
  if (!value) return ''
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('ko-KR', {
      day: '2-digit', hour: '2-digit', hour12: false, minute: '2-digit', month: '2-digit', year: 'numeric',
    }).formatToParts(new Date(value)).map(({ type, value: partValue }) => [type, partValue]),
  )
  return `${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}`
}

function CommentSection({ postId }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = parsePage(searchParams.get('commentPage'))
  const [requestVersion, setRequestVersion] = useState(0)
  const [request, setRequest] = useState({ data: null, error: '', key: '', status: 'loading' })
  const [body, setBody] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingBody, setEditingBody] = useState('')
  const [mutation, setMutation] = useState('')
  const [mutationError, setMutationError] = useState('')
  const mutationControllerRef = useRef(null)
  const { user } = useAuth()
  const requestKey = `${postId}:${page}:${requestVersion}`
  const isCurrentRequest = request.key === requestKey
  const commentsPage = isCurrentRequest ? request.data : null
  const status = isCurrentRequest ? request.status : 'loading'
  const requestError = isCurrentRequest ? request.error : ''
  const allComments = [...(commentsPage?.items ?? [])].sort((left, right) => {
    const leftTime = Date.parse(left.createdAt ?? '') || 0
    const rightTime = Date.parse(right.createdAt ?? '') || 0
    return rightTime - leftTime
  })
  const comments = allComments.slice((page - 1) * pageSize, page * pageSize)
  const totalElements = commentsPage?.totalElements ?? 0
  const totalPages = Math.ceil(totalElements / pageSize)

  useEffect(() => () => mutationControllerRef.current?.abort(), [])

  useEffect(() => {
    const rawPage = searchParams.get('commentPage')
    if (rawPage != null && String(page) !== rawPage) {
      const nextParams = new URLSearchParams(searchParams)
      nextParams.set('commentPage', String(page))
      setSearchParams(nextParams, { replace: true })
    }
  }, [page, searchParams, setSearchParams])

  useEffect(() => {
    const controller = new AbortController()

    getComments(postId, { page: 1, signal: controller.signal, size: 1000 })
      .then((data) => setRequest({ data, error: '', key: requestKey, status: 'success' }))
      .catch((error) => {
        if (!controller.signal.aborted) setRequest({ data: null, error: error.message, key: requestKey, status: 'error' })
      })

    return () => controller.abort()
  }, [page, postId, requestKey])

  useEffect(() => {
    if (status !== 'success' || totalPages === 0 || page <= totalPages) return
    changePage(totalPages, true)
  })

  function changePage(nextPage, replace = false) {
    const nextParams = new URLSearchParams(searchParams)
    if (nextPage <= 1) nextParams.delete('commentPage')
    else nextParams.set('commentPage', String(nextPage))
    setSearchParams(nextParams, { replace })
  }

  async function runMutation(kind, callback) {
    if (mutation) return null
    const controller = new AbortController()
    mutationControllerRef.current = controller
    setMutation(kind)
    setMutationError('')

    try {
      return await callback(controller.signal)
    } catch (error) {
      if (!controller.signal.aborted) setMutationError(error.message)
      return null
    } finally {
      if (mutationControllerRef.current === controller) {
        mutationControllerRef.current = null
        setMutation('')
      }
    }
  }

  async function handleCreate(event) {
    event.preventDefault()
    const numericAuthorId = Number(user?.id)
    const trimmedBody = body.trim()
    if (!Number.isSafeInteger(numericAuthorId) || numericAuthorId < 1) {
      setMutationError('댓글을 작성하려면 먼저 로그인해 주세요.')
      return
    }
    if (!trimmedBody) {
      setMutationError('댓글 내용을 입력해 주세요.')
      return
    }

    const created = await runMutation('create', (signal) =>
      createComment(postId, { authorId: numericAuthorId, body: trimmedBody }, { signal }),
    )
    if (!created) return

    setBody('')
    const nextLastPage = Math.max(1, Math.ceil((totalElements + 1) / pageSize))
    if (page === nextLastPage) setRequestVersion((version) => version + 1)
    else changePage(nextLastPage)
  }

  async function handleUpdate(commentId) {
    const targetComment = comments.find((comment) => comment.id === commentId)
    if (!user || !targetComment || Number(user.id) !== Number(targetComment.author?.id)) {
      setMutationError('댓글 작성자만 수정할 수 있습니다.')
      return
    }
    const trimmedBody = editingBody.trim()
    if (!trimmedBody) {
      setMutationError('수정할 댓글 내용을 입력해 주세요.')
      return
    }
    const updated = await runMutation(`update-${commentId}`, (signal) => updateComment(commentId, trimmedBody, { signal }))
    if (!updated) return
    setEditingId(null)
    setEditingBody('')
    setRequestVersion((version) => version + 1)
  }

  async function handleDelete(commentId) {
    const targetComment = comments.find((comment) => comment.id === commentId)
    if (!user || !targetComment || Number(user.id) !== Number(targetComment.author?.id)) {
      setMutationError('댓글 작성자만 삭제할 수 있습니다.')
      return
    }
    if (!window.confirm('이 댓글을 삭제하시겠습니까?')) return
    const deleted = await runMutation(`delete-${commentId}`, async (signal) => {
      await deleteComment(commentId, { signal })
      return true
    })
    if (!deleted) return

    const nextTotalPages = Math.max(1, Math.ceil((totalElements - 1) / pageSize))
    if (page > nextTotalPages) changePage(nextTotalPages, true)
    else setRequestVersion((version) => version + 1)
  }

  function beginEditing(comment) {
    if (!user || Number(user.id) !== Number(comment.author?.id)) {
      setMutationError('댓글 작성자만 수정할 수 있습니다.')
      return
    }
    setEditingId(comment.id)
    setEditingBody(comment.body)
    setMutationError('')
  }

  return (
    <section className={styles.section} aria-labelledby="comments-title">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <h2 id="comments-title" className="heading1">댓글 목록</h2>
          <span className={`${styles.count} label2`}>{status === 'success' ? totalElements : '…'}</span>
        </div>
        <span className="caption1">최신 댓글순</span>
      </div>

      <form className={styles.createForm} onSubmit={handleCreate}>
        <label className={styles.bodyField}>
          <span className="label2">댓글 내용 <span className="caption2">(로그인 회원으로 등록)</span></span>
          <textarea value={body} onChange={(event) => setBody(event.target.value)} placeholder={user ? '게시글에 대한 댓글 내용을 입력하세요.' : '댓글을 작성하려면 로그인해 주세요.'} rows="3" required disabled={Boolean(mutation) || !user} />
        </label>
        <button className={styles.createButton} type="submit" disabled={Boolean(mutation) || !user}>
          {mutation === 'create' ? '등록 중…' : '댓글 등록'}
        </button>
      </form>

      {mutationError && <p className={`${styles.error} label1`} role="alert">{mutationError}</p>}

      {status === 'loading' && <FeedbackState type="loading" title="댓글을 불러오는 중입니다" />}
      {status === 'error' && (
        <FeedbackState type="error" title="댓글을 불러오지 못했습니다" description={requestError} action={<button className={styles.retryButton} type="button" onClick={() => setRequestVersion((version) => version + 1)}>다시 시도</button>} />
      )}
      {status === 'success' && comments.length === 0 && <FeedbackState type="empty" title="첫 댓글을 남겨 보세요" description="아직 등록된 댓글이 없습니다." />}

      {status === 'success' && comments.length > 0 && (
        <div className={styles.commentList}>
          {comments.map((comment) => (
            <article key={comment.id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <div className={styles.authorGroup}>
                  <span className={`${styles.avatar} caption1`} aria-hidden="true">{comment.author.nickname.trim().charAt(0)}</span>
                  <div>
                    <div className={styles.authorMeta}>
                      <strong className="headline2">{comment.author.nickname}</strong>
                    </div>
                    <p className={`${styles.dates} caption2`}>
                      작성 {formatDateTime(comment.createdAt)} · 수정 {formatDateTime(comment.updatedAt)}
                    </p>
                  </div>
                </div>
                {editingId !== comment.id && user && Number(user.id) === Number(comment.author?.id) && <div className={styles.commentActions}>
                    <button type="button" onClick={() => beginEditing(comment)} disabled={Boolean(mutation)}>수정</button>
                    <button className={styles.deleteButton} type="button" onClick={() => handleDelete(comment.id)} disabled={Boolean(mutation)}>{mutation === `delete-${comment.id}` ? '삭제 중…' : '삭제'}</button>
                  </div>}
              </div>

              {editingId === comment.id ? (
                <div className={styles.editForm}>
                  <textarea value={editingBody} onChange={(event) => setEditingBody(event.target.value)} rows="3" aria-label="댓글 수정 내용" disabled={Boolean(mutation)} />
                  <div>
                    <button type="button" onClick={() => setEditingId(null)} disabled={Boolean(mutation)}>취소</button>
                    <button type="button" onClick={() => handleUpdate(comment.id)} disabled={Boolean(mutation)}>{mutation === `update-${comment.id}` ? '저장 중…' : '저장'}</button>
                  </div>
                </div>
              ) : (
                <p className={`${styles.commentBody} body2-reading`}>{comment.body}</p>
              )}
            </article>
          ))}
        </div>
      )}

      {status === 'success' && (
        <div className={styles.footer}>
          <span className="caption1">총 {totalElements}개 댓글 · {page} / {Math.max(totalPages, 1)} 페이지</span>
          <Pagination ariaLabel="댓글 페이지" page={page} totalPages={totalPages} onPageChange={changePage} />
        </div>
      )}
    </section>
  )
}

export default CommentSection
