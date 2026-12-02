import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getPost } from '../../api/posts.js'
import { generateQuizzes, getQuizzes, gradeQuiz } from '../../api/quizzes.js'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import styles from './PostQuizPage.module.css'

function PostQuizPage() {
  const { postId } = useParams()
  const numericPostId = Number(postId)
  const isValidPostId = Number.isSafeInteger(numericPostId) && numericPostId > 0
  const [post, setPost] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [loadError, setLoadError] = useState('')
  const [questionCount, setQuestionCount] = useState('3')
  const [answers, setAnswers] = useState({})
  const [grades, setGrades] = useState({})
  const [isGenerating, setIsGenerating] = useState(false)
  const [gradingId, setGradingId] = useState(null)
  const [actionError, setActionError] = useState('')
  const controllerRef = useRef(null)

  useEffect(() => {
    if (!isValidPostId) return undefined
    const controller = new AbortController()
    controllerRef.current = controller
    Promise.all([getPost(numericPostId, { signal: controller.signal }), getQuizzes(numericPostId, { signal: controller.signal })])
      .then(([postData, quizData]) => {
        setPost(postData)
        setQuizzes(Array.isArray(quizData) ? quizData : [])
        setLoadError('')
      })
      .catch((error) => {
        if (!controller.signal.aborted) setLoadError(error.message)
      })
    return () => controller.abort()
  }, [isValidPostId, numericPostId])

  useEffect(() => () => controllerRef.current?.abort(), [])

  async function handleGenerate(event) {
    event.preventDefault()
    const count = Number(questionCount)
    if (!Number.isSafeInteger(count) || count < 1) {
      setActionError('생성 문항 수는 1 이상의 정수로 입력해 주세요.')
      return
    }
    setIsGenerating(true)
    setActionError('')
    try {
      const generated = await generateQuizzes(numericPostId, count)
      setQuizzes(Array.isArray(generated) ? generated : [])
      setAnswers({})
      setGrades({})
    } catch (error) {
      setActionError(error.message)
    } finally {
      setIsGenerating(false)
    }
  }

  async function handleGrade(quizId) {
    const answer = (answers[quizId] ?? '').trim()
    if (!answer) {
      setActionError('답안을 입력한 뒤 제출해 주세요.')
      return
    }
    setGradingId(quizId)
    setActionError('')
    try {
      const result = await gradeQuiz(quizId, answer)
      setGrades((current) => ({ ...current, [quizId]: result }))
    } catch (error) {
      setActionError(error.message)
    } finally {
      setGradingId(null)
    }
  }

  const status = !isValidPostId ? 'error' : loadError ? 'error' : post ? 'success' : 'loading'
  const answeredCount = Object.keys(grades).length

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <p className="label1"><Link to="/posts">게시글 목록</Link> / <Link to={`/posts/${postId}`}>원문 게시글</Link> / 연계 퀴즈</p>
          <h1 className="title1">{post ? post.title : '연계 퀴즈'}</h1>
          <p className="body1">게시글 내용을 바탕으로 만든 퀴즈를 풀고 답안을 제출해 보세요.</p>
        </div>
        <Link className={styles.sourceLink} to={`/posts/${postId}`}>원문 보기</Link>
      </header>

      {status === 'loading' && <FeedbackState type="loading" title="퀴즈를 불러오는 중입니다" />}
      {status === 'error' && <FeedbackState type="error" title="퀴즈를 불러오지 못했습니다" description={!isValidPostId ? '게시글 ID는 1 이상의 정수여야 합니다.' : loadError} />}
      {status === 'success' && (
        <>
          <section className={styles.generator} aria-labelledby="generator-title">
            <div><h2 id="generator-title" className="heading2">AI 퀴즈 생성</h2><p className="body2">생성할 문항 수를 입력하면 게시글 기반 퀴즈를 만듭니다.</p></div>
            <form className={styles.generateForm} onSubmit={handleGenerate}>
              <label className="label1">생성 문항 수<input type="number" min="1" step="1" value={questionCount} onChange={(event) => setQuestionCount(event.target.value)} disabled={isGenerating} /></label>
              <button type="submit" disabled={isGenerating}>{isGenerating ? '생성 중…' : '퀴즈 생성하기'}</button>
            </form>
          </section>

          <div className={styles.stats} aria-label="퀴즈 통계"><span>전체 <strong>{quizzes.length}</strong></span><span>채점 완료 <strong>{answeredCount}</strong></span><span>대기 <strong>{Math.max(quizzes.length - answeredCount, 0)}</strong></span></div>
          {actionError && <p className={`${styles.error} label1`} role="alert">{actionError}</p>}
          {quizzes.length === 0 ? <FeedbackState type="empty" title="아직 생성된 퀴즈가 없습니다" description="문항 수를 정하고 퀴즈 생성하기를 눌러 주세요." /> : (
            <section className={styles.quizList} aria-label="퀴즈 목록">
              {quizzes.map((quiz, index) => {
                const grade = grades[quiz.id]
                return <article className={styles.quizCard} key={quiz.id}><div className={styles.quizMeta}><span className="label2">문항 {index + 1}</span></div><h2 className="heading2">{quiz.question}</h2><textarea className="body1" rows="5" maxLength="1000" value={answers[quiz.id] ?? ''} onChange={(event) => setAnswers((current) => ({ ...current, [quiz.id]: event.target.value }))} placeholder="답안을 입력하세요." disabled={gradingId === quiz.id} /><div className={styles.quizActions}><span className="caption2">{(answers[quiz.id] ?? '').length}/1,000자</span><button type="button" onClick={() => setAnswers((current) => ({ ...current, [quiz.id]: '' }))} disabled={gradingId === quiz.id}>초기화</button><button type="button" onClick={() => handleGrade(quiz.id)} disabled={gradingId === quiz.id}>{gradingId === quiz.id ? '채점 중…' : '제출 및 채점'}</button></div>{grade && <div className={grade.correct ? styles.correct : styles.incorrect} role="status"><strong>{grade.correct ? '정답입니다' : '오답입니다'}</strong><p>{grade.feedback}</p><p>채점 기준: {grade.gradeBy}</p><p>기준 답안: {grade.answer}</p></div>}</article>
              })}
            </section>
          )}
        </>
      )}
    </div>
  )
}

export default PostQuizPage
