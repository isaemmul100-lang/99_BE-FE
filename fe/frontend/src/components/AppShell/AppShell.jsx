import { Link, NavLink, Outlet } from 'react-router'
import useAuth from '../../auth/useAuth.js'
import styles from './AppShell.module.css'

const primaryNavigation = [
  { label: '게시글 목록', to: '/posts' },
  { label: '글작성', to: '/posts/new' },
  { label: '카테고리', to: '/coming-soon/categories' },
  { label: '퀴즈 모음', to: '/quizzes' },
]

const footerNavigation = [
  { label: '이용약관', to: '/coming-soon/terms' },
  { label: '개인정보처리방침', to: '/coming-soon/privacy' },
  { label: '커뮤니티 운영원칙', to: '/coming-soon/community-guidelines' },
  { label: 'API Docs', to: '/coming-soon/api-docs' },
]

function UserIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="3.25" />
      <path d="M5.75 19c.65-3.25 2.75-5 6.25-5s5.6 1.75 6.25 5" />
    </svg>
  )
}

function AppShell() {
  const { user, signOut } = useAuth()
  const userInitial = user?.nickname?.trim()?.charAt(0) || user?.email?.trim()?.charAt(0) || ''
  const navClassName = ({ isActive }) =>
    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`.trim()

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerStart}>
            <Link className={styles.brand} to="/posts" aria-label="Montage 게시글 목록">
              <span className={styles.brandMark}>M</span>
              <span className={`${styles.brandName} heading1`}>Montage</span>
            </Link>

            <nav className={styles.primaryNavigation} aria-label="주요 메뉴">
              {primaryNavigation.map((item) => (
                <NavLink key={item.to} className={navClassName} to={item.to} end={item.to === '/posts'}>
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className={styles.accountNavigation}>
            {user ? <>
              <span className={styles.userGreeting}>{user.nickname ?? user.email}님</span>
              <button className={styles.logoutLink} type="button" onClick={signOut}>로그아웃</button>
              <Link className={styles.profileLink} to="/profile" aria-label="내 프로필">{userInitial || <UserIcon />}</Link>
            </> : <>
              <Link className={styles.accountLink} to="/login">로그인</Link>
              <Link className={styles.registerLink} to="/register">회원가입</Link>
              <Link className={styles.profileLink} to="/profile" aria-label="비회원 프로필"><UserIcon /></Link>
            </>}
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.copyrightGroup}>
            <Link className={styles.footerBrand} to="/posts">
              <span className={styles.footerBrandMark}>M</span>
              <strong>Montage</strong>
            </Link>
            <span className={styles.divider} aria-hidden="true" />
            <small>© 2025 Montage Inc. All rights reserved.</small>
          </div>

          <nav className={styles.footerNavigation} aria-label="푸터 메뉴">
            {footerNavigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default AppShell
