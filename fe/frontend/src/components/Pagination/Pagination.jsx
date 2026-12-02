import styles from './Pagination.module.css'

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 'end-ellipsis', totalPages]
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'start-ellipsis',
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ]
  }

  return [
    1,
    'start-ellipsis',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'end-ellipsis',
    totalPages,
  ]
}

function Pagination({ ariaLabel = '게시글 페이지', onPageChange, page, totalPages }) {
  if (totalPages <= 1) {
    return null
  }

  const pages = getVisiblePages(page, totalPages)

  return (
    <nav className={styles.pagination} aria-label={ariaLabel}>
      <button
        className={styles.directionButton}
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <span className={styles.directionLabel}>이전</span>
        <span className={styles.directionSymbol} aria-hidden="true">
          ‹
        </span>
      </button>

      {pages.map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            className={`${styles.pageButton} ${item === page ? styles.currentPage : ''}`.trim()}
            type="button"
            aria-current={item === page ? 'page' : undefined}
            aria-label={`${item}페이지`}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ) : (
          <span key={item} className={styles.ellipsis} aria-hidden="true">
            …
          </span>
        ),
      )}

      <button
        className={styles.directionButton}
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        <span className={styles.directionLabel}>다음</span>
        <span className={styles.directionSymbol} aria-hidden="true">
          ›
        </span>
      </button>
    </nav>
  )
}

export default Pagination
