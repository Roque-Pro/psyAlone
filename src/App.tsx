import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'sonner'
import { HomePage, AvaliacaoPage, BlogPage, LoginPage, DashboardPage, BlogPostPage } from '@/pages'
import { AuthProvider } from '@/lib/AuthContext'
import { ErrorBoundary } from '@/components'

const queryClient = new QueryClient()

export default function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/avaliacao" element={<AvaliacaoPage />} />
            <Route path="/blog/:slug" element={
              <ErrorBoundary>
                <BlogPostPage />
              </ErrorBoundary>
            } />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}
