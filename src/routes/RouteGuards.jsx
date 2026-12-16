import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { PageLoading } from '../components/common/StateMessage'

export function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth()
  const location = useLocation()
  if (isLoading) return <PageLoading />
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace state={{ from: location.pathname }} />
}

export function AdminRoute() {
  const { user, isLoading } = useAuth()
  if (isLoading) return <PageLoading />
  return user?.roles?.includes('ADMIN') ? <Outlet /> : <Navigate to="/" replace />
}
