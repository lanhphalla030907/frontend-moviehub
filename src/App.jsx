import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import AppLayout from './components/layout/AppLayout'
import { AdminRoute, ProtectedRoute } from './routes/RouteGuards'
import HomePage from './pages/Home/HomePage'
import SearchPage from './pages/Search/SearchPage'
import MovieDetailsPage from './pages/MovieDetails/MovieDetailsPage'
import WatchlistPage from './pages/Watchlist/WatchlistPage'
import ProfilePage from './pages/Profile/ProfilePage'
import AdminPage from './pages/Admin/AdminPage'
import { LoginPage, RegisterPage } from './pages/Auth/AuthPages'
import { EmptyState } from './components/common/StateMessage'
import { LanguageProvider } from './i18n'

function App() {
  return <LanguageProvider><AuthProvider><BrowserRouter><Routes><Route element={<AppLayout />}><Route index element={<HomePage />} /><Route path="search" element={<SearchPage />} /><Route path="movies/:movieId" element={<MovieDetailsPage />} /><Route element={<ProtectedRoute />}><Route path="watchlist" element={<WatchlistPage />} /><Route path="profile" element={<ProfilePage />} /></Route><Route element={<AdminRoute />}><Route path="admin" element={<AdminPage />} /></Route><Route path="*" element={<div className="mx-auto w-[calc(100%-2rem)] max-w-[1180px] pt-12 sm:w-[calc(100%-3rem)] sm:pt-16"><EmptyState title="This page left the cutting room" message="The page you requested does not exist." /></div>} /></Route><Route path="login" element={<LoginPage />} /><Route path="register" element={<RegisterPage />} /></Routes></BrowserRouter></AuthProvider></LanguageProvider>
}

export default App
