import styles from './FeedbackState.module.css'

const defaultCopy = {
  loading: {
    title: '불러오는 중입니다',
    description: '잠시만 기다려 주세요.',
  },
  empty: {
    title: '표시할 내용이 없습니다',
    description: '조건을 바꾸거나 새 내용을 등록해 보세요.',
  },
  error: {
    title: '요청을 완료하지 못했습니다',
    description: '잠시 후 다시 시도해 주세요.',
  },
}

function FeedbackState({ action, description, title, type = 'empty' }) {
  const copy = defaultCopy[type] ?? defaultCopy.empty

  return (
    <section className={styles.state} role={type === 'error' ? 'alert' : 'status'}>
      <span className={styles.symbol} aria-hidden="true">
        {type === 'loading' ? '…' : type === 'error' ? '!' : '–'}
      </span>
      <h2 className="heading2">{title ?? copy.title}</h2>
      <p className="body1">{description ?? copy.description}</p>
      {action}
    </section>
  )
}

export default FeedbackState
