import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { getComments } from '../../api/comments.js'
import useAuth from '../../auth/useAuth.js'
import { getPosts } from '../../api/posts.js'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import styles from './ProfilePage.module.css'

function formatDate(value, withTime = false) {
  if (!value) return '-'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '-'
  return withTime
    ? date.toLocaleString('ko-KR', { dateStyle: 'medium', timeStyle: 'short' })
    : date.toLocaleDateString('ko-KR', { dateStyle: 'medium' })
}

function ProfilePage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab] = useState('posts')
  const [data, setData] = useState({ comments: [], posts: [] })
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return undefined
    const controller = new AbortController()
    async function loadProfile() {
      try {
        const postsPage = await getPosts({ page: 1, size: 100, signal: controller.signal })
        const posts = (postsPage?.items ?? []).filter((post) => post.authorName === user.nickname)
        setData((current) => ({ ...current, posts }))
        setStatus('success')
        try {
          const commentResults = await Promise.all(posts.map(async (post) => {
            const commentsPage = await getComments(post.id, { page: 1, size: 1000, signal: controller.signal })
            return (commentsPage?.items ?? []).filter((comment) => comment.author?.nickname === user.nickname).map((comment) => ({ ...comment, post }))
          }))
          if (!controller.signal.aborted) setData((current) => ({ ...current, comments: commentResults.flat() }))
        } catch (commentError) {
          if (controller.signal.aborted) throw commentError
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message)
          setStatus('error')
        }
      }
    }
    loadProfile()
    return () => controller.abort()
  }, [user])

  const isGuest = !user
  const profile = user ?? {
    nickname: '비회원',
    email: '로그인을 해주세요',
    joinedAt: null,
    withdrawnAt: null,
  }
  const initials = isGuest ? '비' : profile.nickname?.trim()?.charAt(0) || profile.email?.trim()?.charAt(0) || '?'
  const activeItems = tab === 'posts' ? data.posts : data.comments

  function handleLogout() {
    signOut()
    navigate('/login', { replace: true })
  }

  return <div className={styles.page}>
    <section className={styles.profileCard}>
      <div className={styles.profileHeader}>
        <div className={styles.identity}><div className={styles.avatar}>{initials}</div><div className={styles.nameLine}><h1 className="title3">{profile.nickname}</h1><span className={`${styles.statusBadge} ${isGuest ? styles.guestBadge : ''} caption1`}>{isGuest ? '비회원' : profile.withdrawnAt ? '탈퇴 회원' : '정상 회원'}</span></div></div>
        {!isGuest && <button className={styles.logoutButton} type="button" onClick={handleLogout}>↪ 로그아웃</button>}
      </div>
      <div className={styles.infoGrid}><div><span className="caption1">가입 일시</span><strong className="body1">{formatDate(profile.joinedAt, true)}</strong></div><div><span className="caption1">이메일</span><strong className="body1">{profile.email}</strong></div><div><span className="caption1">인증 계정</span><strong className="body1">{isGuest ? '미인증' : '이메일 연동 완료'}</strong></div></div>
    </section>

    <section className={styles.contentCard}>
      <div className={styles.tabs} role="tablist" aria-label="내 활동">
        <button type="button" disabled={isGuest} className={tab === 'posts' ? styles.activeTab : ''} onClick={() => setTab('posts')}>▤ 작성한 게시글 <span>{data.posts.length}</span></button>
        <button type="button" disabled={isGuest} className={tab === 'comments' ? styles.activeTab : ''} onClick={() => setTab('comments')}>▱ 작성한 댓글 <span>{data.comments.length}</span></button>
      </div>
      {isGuest && <FeedbackState title="비회원 활동 내역" description="비회원 상태에서는 활동 내역이 제공되지 않습니다." />}
      {!isGuest && status === 'loading' && <FeedbackState type="loading" title="활동 내역을 불러오는 중입니다" />}
      {!isGuest && status === 'error' && <FeedbackState type="error" title="활동 내역을 불러오지 못했습니다" description={error} />}
      {!isGuest && status === 'success' && activeItems.length === 0 && <FeedbackState title="표시할 활동이 없습니다" description="아직 작성한 콘텐츠가 없습니다." />}
      {!isGuest && status === 'success' && activeItems.length > 0 && <div className={styles.activityList}>{tab === 'posts' ? data.posts.map((post) => <Link className={styles.activityItem} key={post.id} to={`/posts/${post.id}`}><div><div className={`${styles.activityMeta} caption1`}><span>{post.categoryName}</span><span>{formatDate(post.createdAt)}</span></div><h2 className="headline1">{post.title}</h2></div><span aria-hidden="true">›</span></Link>) : data.comments.map((comment) => <Link className={styles.activityItem} key={comment.id} to={`/posts/${comment.postId}`}><div><div className={`${styles.activityMeta} caption1`}><span>댓글</span><span>{formatDate(comment.createdAt, true)}</span></div><strong className={`${styles.commentPostTitle} headline1`}>{comment.post?.title}</strong><p className="body2">{comment.body}</p></div><span aria-hidden="true">›</span></Link>)}</div>}
    </section>
  </div>
}

export default ProfilePage
