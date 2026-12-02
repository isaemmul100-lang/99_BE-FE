import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { getQuizCollection } from '../../api/quizzes.js'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import styles from './QuizzesPage.module.css'

function HighlightText({ text, query }) {
  if (!query.trim()) return text
  const source = String(text ?? '')
  const normalizedSource = source.toLocaleLowerCase('ko-KR')
  const normalizedQuery = query.trim().toLocaleLowerCase('ko-KR')
  const parts = []
  let cursor = 0
  let matchIndex = normalizedSource.indexOf(normalizedQuery, cursor)

  while (matchIndex !== -1) {
    if (matchIndex > cursor) parts.push(source.slice(cursor, matchIndex))
    parts.push(<mark className={styles.highlight} key={`${matchIndex}-${normalizedQuery}`}>{source.slice(matchIndex, matchIndex + normalizedQuery.length)}</mark>)
    cursor = matchIndex + normalizedQuery.length
    matchIndex = normalizedSource.indexOf(normalizedQuery, cursor)
  }

  if (cursor === 0) return source
  if (cursor < source.length) parts.push(source.slice(cursor))
  return parts
}

function QuizzesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [items, setItems] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [searchInput, setSearchInput] = useState(() => searchParams.get('q') ?? '')
  const selectedPostId = searchParams.get('postId') ?? 'all'

  useEffect(() => {
    const controller = new AbortController()
    getQuizCollection({ signal: controller.signal })
      .then((result) => {
        setItems(result.items)
        setStatus('success')
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setStatus('error')
          setError(requestError.message)
        }
      })
    return () => controller.abort()
  }, [])

  const posts = useMemo(() => {
    const map = new Map()
    items.forEach((item) => {
      if (item.post?.id != null && !map.has(item.post.id)) map.set(item.post.id, item.post)
    })
    return [...map.values()]
  }, [items])

  const postGroups = useMemo(() => {
    const groups = new Map()
    items.forEach((quiz) => {
      const key = String(quiz.postId)
      const current = groups.get(key)
      if (current) current.quizzes.push(quiz)
      else groups.set(key, { key, post: quiz.post, postId: quiz.postId, quizzes: [quiz] })
    })
    return [...groups.values()]
  }, [items])

  const normalizedSearchTerm = searchInput.trim().toLocaleLowerCase('ko-KR')
  const filteredGroups = postGroups.filter((group) => {
    const matchesPost = selectedPostId === 'all' || String(group.postId) === selectedPostId
    const searchableText = `${group.post?.title ?? ''} ${group.post?.categoryName ?? ''}`.toLocaleLowerCase('ko-KR')
    return matchesPost && (!normalizedSearchTerm || searchableText.includes(normalizedSearchTerm))
  })
  const selectedPost = posts.find((post) => String(post.id) === selectedPostId)

  function formatPostLabel(post) {
    return `${post.categoryName ?? '카테고리 없음'} / ${post.title}`
  }

  function selectPost(postId) {
    const nextParams = new URLSearchParams(searchParams)
    if (postId === 'all') nextParams.delete('postId')
    else nextParams.set('postId', postId)
    setSearchParams(nextParams)
  }

  function updateSearchQuery(value) {
    const nextParams = new URLSearchParams(searchParams)
    if (value) nextParams.set('q', value)
    else nextParams.delete('q')
    setSearchParams(nextParams)
  }

  function updateSearch(event) {
    const value = event.target.value
    setSearchInput(value)
    if (!event.nativeEvent.isComposing) updateSearchQuery(value)
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className="title1">퀴즈 모음</h1>
        <p className="body1">등록된 전체 퀴즈 문항 목록입니다.</p>
      </header>

      {status === 'loading' && <FeedbackState type="loading" title="퀴즈 모음을 불러오는 중입니다" />}
      {status === 'error' && <FeedbackState type="error" title="퀴즈 모음을 불러오지 못했습니다" description={error} />}
      {status === 'success' && <>
        <section className={styles.filterPanel} aria-label="게시글별 퀴즈 필터">
          <button type="button" className={styles.filterHeading} aria-expanded={isFilterOpen} onClick={() => setIsFilterOpen((open) => !open)}>
            <span className={styles.filterHeadingText}><strong className="heading2">게시글별 필터</strong><span className="caption1">{filteredGroups.length}개 목록</span></span>
            <span className={styles.filterSelected}>{selectedPost ? <><HighlightText text={selectedPost.categoryName} query={searchInput} /> / <HighlightText text={selectedPost.title} query={searchInput} /></> : '전체 퀴즈'}</span>
            <span className={styles.expandIcon} aria-hidden="true">{isFilterOpen ? '⌃' : '⌄'}</span>
          </button>
          {isFilterOpen && <div className={styles.filterOptions} role="listbox" aria-label="게시글 선택">
            <button type="button" className={selectedPostId === 'all' ? styles.activeTab : ''} onClick={() => { selectPost('all'); setIsFilterOpen(false) }}>전체 퀴즈</button>
            {posts.map((post) => <button type="button" key={post.id} className={selectedPostId === String(post.id) ? styles.activeTab : ''} onClick={() => { selectPost(String(post.id)); setIsFilterOpen(false) }}><HighlightText text={formatPostLabel(post)} query={searchInput} /></button>)}
          </div>}
          <label className={styles.searchField}>
            <span className="label1">게시글 검색</span>
            <input type="search" value={searchInput} onChange={updateSearch} onCompositionEnd={(event) => updateSearchQuery(event.currentTarget.value)} placeholder="게시글 제목 또는 카테고리로 검색" />
          </label>
        </section>

        {filteredGroups.length === 0 ? <FeedbackState type="empty" title="등록된 퀴즈가 없습니다" description="다른 게시글 필터를 선택해 보세요." /> : <section className={styles.list} aria-label="전체 퀴즈 목록">
          {filteredGroups.map((group) => <article className={styles.card} key={group.key}>
            <div className={styles.cardContent}>
              <div className={`${styles.meta} caption1`}><span>퀴즈 {group.quizzes.length}문항</span><span className={styles.postBadge}>▤ <HighlightText text={group.post?.categoryName ?? '카테고리 없음'} query={searchInput} /></span></div>
              <h2 className="headline1"><HighlightText text={group.post?.title ?? '게시글 퀴즈'} query={searchInput} /></h2>
              <p className="body2">이 게시글로 만든 퀴즈 {group.quizzes.length}개를 풀 수 있습니다.</p>
            </div>
            <Link className={styles.solveLink} to={`/posts/${group.postId}/quizzes`}>◉ 퀴즈 풀기</Link>
          </article>)}
        </section>}
      </>}
    </div>
  )
}

export default QuizzesPage
