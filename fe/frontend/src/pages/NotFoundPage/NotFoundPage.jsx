import { Link } from 'react-router'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import styles from './NotFoundPage.module.css'

function NotFoundPage() {
  return (
    <FeedbackState
      type="error"
      title="페이지를 찾을 수 없습니다"
      description="주소가 올바른지 확인해 주세요."
      action={
        <Link className={styles.homeLink} to="/posts">
          게시글 목록으로 이동
        </Link>
      }
    />
  )
}

export default NotFoundPage
