import { useEffect, useRef, useState } from 'react'
import useAuth from '../../auth/useAuth.js'
import { getCategories } from '../../api/categories.js'
import MarkdownContent from '../MarkdownContent/MarkdownContent.jsx'
import styles from './PostForm.module.css'

const emptyValues = {
  categoryId: '',
  content: '',
  referenceUrl: '',
  title: '',
}

const formatOptions = [
  { action: 'bold', label: '굵게', symbol: 'B' },
  { action: 'italic', label: '기울임', symbol: 'I' },
  { action: 'heading', label: '제목', symbol: 'T' },
  { action: 'code', label: '코드', symbol: '</>' },
  { action: 'quote', label: '인용문', symbol: '❞' },
  { action: 'unordered', label: '글머리 기호 목록', symbol: '•≡' },
  { action: 'ordered', label: '번호 목록', symbol: '1≡' },
  { action: 'link', label: '링크', symbol: '↗' },
]

function PostForm({
  initialValues = emptyValues,
  isSubmitting = false,
  mode = 'create',
  onCancel,
  onSubmit,
  submitError = '',
}) {
  const [values, setValues] = useState(() => ({ ...emptyValues, ...initialValues }))
  const [categories, setCategories] = useState([])
  const [categoryError, setCategoryError] = useState('')
  const [activeTab, setActiveTab] = useState('write')
  const [validationError, setValidationError] = useState('')
  const textareaRef = useRef(null)
  const isCreateMode = mode === 'create'
  const { user } = useAuth()

  useEffect(() => {
    const controller = new AbortController()

    getCategories({ signal: controller.signal })
      .then((data) => {
        setCategories(data ?? [])
        setCategoryError('')
      })
      .catch((error) => {
        if (controller.signal.aborted) return
        setCategoryError(error.message)
      })

    return () => controller.abort()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setValidationError('')
  }

  function replaceSelection(action) {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selected = values.content.slice(start, end)
    let replacement = selected
    let selectionOffset = 0

    if (action === 'bold') {
      replacement = `**${selected || '굵은 텍스트'}**`
      selectionOffset = 2
    } else if (action === 'italic') {
      replacement = `*${selected || '기울임 텍스트'}*`
      selectionOffset = 1
    } else if (action === 'code') {
      replacement = selected.includes('\n')
        ? `\`\`\`\n${selected || '코드'}\n\`\`\``
        : `\`${selected || '코드'}\``
      selectionOffset = selected.includes('\n') ? 4 : 1
    } else if (action === 'link') {
      replacement = `[${selected || '링크 텍스트'}](https://)`
      selectionOffset = 1
    } else {
      const lineStart = values.content.lastIndexOf('\n', start - 1) + 1
      const lineEndIndex = values.content.indexOf('\n', end)
      const lineEnd = lineEndIndex === -1 ? values.content.length : lineEndIndex
      const lines = values.content.slice(lineStart, lineEnd).split('\n')
      const prefix = action === 'heading' ? '# ' : action === 'quote' ? '> ' : action === 'ordered' ? '1. ' : '- '
      replacement = lines.map((line) => `${prefix}${line}`).join('\n')
      setValues((current) => ({
        ...current,
        content: `${current.content.slice(0, lineStart)}${replacement}${current.content.slice(lineEnd)}`,
      }))
      requestAnimationFrame(() => {
        textarea.focus()
        textarea.setSelectionRange(lineStart + prefix.length, lineStart + replacement.length)
      })
      return
    }

    const nextContent = `${values.content.slice(0, start)}${replacement}${values.content.slice(end)}`
    setValues((current) => ({ ...current, content: nextContent }))
    requestAnimationFrame(() => {
      textarea.focus()
      const nextStart = start + selectionOffset
      const nextEnd = selected ? nextStart + selected.length : start + replacement.length - selectionOffset
      textarea.setSelectionRange(nextStart, nextEnd)
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = values.title.trim()
    const content = values.content.trim()

    if (!title || !content) {
      setValidationError('제목과 본문을 입력해 주세요.')
      if (!content) {
        setActiveTab('write')
        requestAnimationFrame(() => textareaRef.current?.focus())
      }
      return
    }

    const authorId = Number(user?.id)
    if (isCreateMode && (!Number.isSafeInteger(authorId) || authorId < 1)) {
      setValidationError('게시글을 작성하려면 먼저 로그인해 주세요.')
      return
    }

    setValidationError('')

    onSubmit({
      categoryId: Number(values.categoryId),
      content,
      referenceUrl: values.referenceUrl.trim(),
      title,
      ...(isCreateMode ? { authorId } : {}),
    })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <section className={styles.panel} aria-labelledby="metadata-title">
        <div className={styles.panelHeader}>
          <h2 id="metadata-title" className="headline2">기본 메타데이터</h2>
          <span className="caption1">* 필수 입력 항목</span>
        </div>

        <div className={styles.twoColumns}>
          <label className={styles.field}>
            <span className="label1">카테고리 선택 <em>*</em></span>
            <select
              name="categoryId"
              value={values.categoryId}
              onChange={handleChange}
              required
              disabled={categories.length === 0 || isSubmitting}
            >
              <option value="">카테고리를 선택하세요</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </label>

        </div>

        {categoryError && (
          <p className={`${styles.errorMessage} label1`} role="alert">
            카테고리를 불러오지 못했습니다. {categoryError}
          </p>
        )}

        <label className={styles.field}>
          <span className="label1">게시글 제목 <em>*</em></span>
          <input
            className="headline1"
            name="title"
            value={values.title}
            onChange={handleChange}
            placeholder="게시글 제목을 입력하세요"
            required
            disabled={isSubmitting}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.labelRow}>
            <span className="label1">참고 자료 URL (referenceUrl)</span>
            <span className="caption2">선택 사항</span>
          </span>
          <input
            name="referenceUrl"
            type="url"
            value={values.referenceUrl}
            onChange={handleChange}
            placeholder="https://developer.mozilla.org/..."
            disabled={isSubmitting}
          />
        </label>
      </section>

      <section className={styles.panel} aria-labelledby="content-title">
        <div className={styles.contentHeader}>
          <h2 id="content-title" className="headline2">본문 내용 (content) <em>*</em></h2>
          <div className={styles.tabs} role="tablist" aria-label="본문 보기 방식">
            <button
              className={activeTab === 'write' ? styles.activeTab : ''}
              type="button"
              role="tab"
              aria-selected={activeTab === 'write'}
              onClick={() => setActiveTab('write')}
            >
              편집기
            </button>
            <button
              className={activeTab === 'preview' ? styles.activeTab : ''}
              type="button"
              role="tab"
              aria-selected={activeTab === 'preview'}
              onClick={() => setActiveTab('preview')}
            >
              미리보기
            </button>
          </div>
        </div>

        {activeTab === 'write' ? (
          <>
            <div className={styles.toolbar} aria-label="Markdown 서식 도구">
              <div className={styles.formatButtons}>
                {formatOptions.map((option) => (
                  <button
                    key={option.action}
                    type="button"
                    title={option.label}
                    aria-label={option.label}
                    onClick={() => replaceSelection(option.action)}
                    disabled={isSubmitting}
                  >
                    {option.symbol}
                  </button>
                ))}
              </div>
              <span className="caption2">{values.content.length.toLocaleString('ko-KR')}자 작성됨</span>
            </div>
            <textarea
              ref={textareaRef}
              className="body1"
              name="content"
              value={values.content}
              onChange={handleChange}
              placeholder="기술 아티클 본문 및 문제 해결 과정을 상세히 작성하세요. 기본 Markdown 문법을 지원합니다."
              required
              disabled={isSubmitting}
              rows="16"
            />
          </>
        ) : (
          <div className={styles.preview} role="tabpanel">
            <MarkdownContent content={values.content} />
          </div>
        )}
      </section>

      <section className={styles.actionBar} aria-label="게시글 저장 작업">
        <button className={styles.cancelButton} type="button" onClick={onCancel} disabled={isSubmitting}>
          취소
        </button>
        <div className={styles.submitGroup}>
          <button className={styles.submitButton} type="submit" disabled={isSubmitting || categories.length === 0}>
            {isSubmitting ? '등록 중…' : isCreateMode ? '게시글 등록하기' : '게시글 수정하기'}
          </button>
        </div>
      </section>

      {validationError && <p className={`${styles.submitError} label1`} role="alert">{validationError}</p>}
      {submitError && <p className={`${styles.submitError} label1`} role="alert">{submitError}</p>}
    </form>
  )
}

export default PostForm
