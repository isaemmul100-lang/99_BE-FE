import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { loginMember, registerMember } from '../../api/auth.js'
import useAuth from '../../auth/useAuth.js'
import styles from './AuthPage.module.css'

function AuthPage({ mode }) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ email: '', nickname: '', password: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    setStatus('loading')
    setError('')
    try {
      if (isRegister) {
        await registerMember(form)
        setStatus('success')
      } else {
        const member = await loginMember({ email: form.email, password: form.password })
        signIn(member)
        navigate('/posts', { replace: true })
      }
    } catch (requestError) {
      setStatus('error')
      setError(requestError.message)
    }
  }

  return (
    <div className={styles.page}>
      <section className={styles.card} aria-labelledby="auth-title">
        <div className={styles.logo}>M</div>
        {isRegister && status === 'success' ? <>
          <h1 id="auth-title" className="display3">회원가입이 되었습니다.</h1>
          <p className="body2">Montage 계정이 생성되었습니다. 로그인 후 서비스를 이용해 주세요.</p>
          <Link className={styles.primaryLink} to="/login">로그인하러 가기  →</Link>
        </> : <>
        {isRegister ? <>
          <h1 id="auth-title" className="display3">회원가입</h1>
          <p className="body2">새 계정을 생성하고 지식 공유 및 퀴즈 풀이를 시작하세요.</p>
        </> : <>
          <div className={styles.authBrand}><strong>Montage</strong><span>AUTHENTICATION</span></div>
          <h1 id="auth-title" className="title1">로그인</h1>
          <p className="body2">Montage 계정에 로그인하여 기술 아티클과 퀴즈를 학습하세요.</p>
          {location.state?.registered && <p className={styles.notice} role="status">회원가입이 완료되었습니다. 로그인해 주세요.</p>}
        </>}
        <form className={styles.form} onSubmit={submit}>
          <label htmlFor="email">이메일 (email) <em>*</em></label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={updateField} placeholder="name@example.com" />
          {isRegister && <><label htmlFor="nickname">닉네임 (nickname) <em>*</em></label><input id="nickname" name="nickname" type="text" autoComplete="nickname" required value={form.nickname} onChange={updateField} placeholder="서비스에서 표시될 닉네임 입력" /><small>게시글 및 댓글 작성자명으로 노출됩니다.</small></>}
          <label htmlFor="password">비밀번호 (password) <em>*</em></label>
          <input id="password" name="password" type="password" autoComplete={isRegister ? 'new-password' : 'current-password'} required value={form.password} onChange={updateField} placeholder="비밀번호를 입력하세요" />
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? '처리 중…' : isRegister ? '회원가입 완료  →' : '로그인  →'}</button>
        </form>
        <div className={styles.switchLink}>{isRegister ? <>이미 계정이 있으신가요? <Link to="/login">로그인하기</Link></> : <>아직 계정이 없으신가요? <Link to="/register">회원가입하기</Link></>}</div>
        </>}
      </section>
    </div>
  )
}

export default AuthPage
