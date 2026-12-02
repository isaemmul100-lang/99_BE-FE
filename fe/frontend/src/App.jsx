import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import AppShell from './components/AppShell/AppShell.jsx'
import ComingSoonPage from './pages/ComingSoonPage/ComingSoonPage.jsx'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage.jsx'
import PostCreatePage from './pages/PostCreatePage/PostCreatePage.jsx'
import PostDetailPage from './pages/PostDetailPage/PostDetailPage.jsx'
import PostEditPage from './pages/PostEditPage/PostEditPage.jsx'
import PostListPage from './pages/PostListPage/PostListPage.jsx'
import PostQuizPage from './pages/PostQuizPage/PostQuizPage.jsx'
import QuizzesPage from './pages/QuizzesPage/QuizzesPage.jsx'
import AuthPage from './pages/AuthPage/AuthPage.jsx'
import ProfilePage from './pages/ProfilePage/ProfilePage.jsx'
import AuthProvider from './auth/AuthProvider.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<AppShell />}>
          <Route index element={<Navigate replace to="/posts" />} />
          <Route path="posts" element={<PostListPage />} />
          <Route path="posts/new" element={<PostCreatePage />} />
          <Route path="posts/:postId" element={<PostDetailPage />} />
          <Route path="posts/:postId/edit" element={<PostEditPage />} />
          <Route path="posts/:postId/quizzes" element={<PostQuizPage />} />
          <Route path="quizzes" element={<QuizzesPage />} />
          <Route path="login" element={<AuthPage mode="login" />} />
          <Route path="register" element={<AuthPage mode="register" />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="coming-soon/:feature" element={<ComingSoonPage />} />
          <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
