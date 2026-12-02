import { Link, useParams } from 'react-router'
import FeedbackState from '../../components/FeedbackState/FeedbackState.jsx'
import styles from './ComingSoonPage.module.css'

const featureLabels = {
  'api-docs': 'API Docs',
  categories: '카테고리',
  'community-guidelines': '커뮤니티 운영원칙',
  login: '로그인',
  privacy: '개인정보처리방침',
  profile: '내 프로필',
  quizzes: '퀴즈 모음',
  register: '회원가입',
  terms: '이용약관',
}

function ComingSoonPage() {
  const { feature } = useParams()
  const featureLabel = featureLabels[feature] ?? '이 기능'

  return (
    <FeedbackState
      title={`${featureLabel} 준비 중`}
      description="더 나은 기능으로 찾아올 수 있도록 준비하고 있습니다."
      action={
        <Link className={styles.backLink} to="/posts">
          게시글 목록으로 돌아가기
        </Link>
      }
    />
  )
}

export default ComingSoonPage
