import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './styles/index.css'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import LandingPage from './pages/LandingPage'
import { LoginPage, RegisterPage, ForgotPasswordPage, ResetPasswordPage } from './pages/AuthPages'
import { DashboardPage, HumanizerPage, DetectorPage, PlagiarismPage, HistoryPage, ProfilePage, PricingPage } from './pages/DashboardPages'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><AuthProvider><BrowserRouter><Routes>
    <Route path='/' element={<LandingPage/>} />
    <Route path='/login' element={<LoginPage/>} />
    <Route path='/register' element={<RegisterPage/>} />
    <Route path='/forgot-password' element={<ForgotPasswordPage/>} />
    <Route path='/reset-password' element={<ResetPasswordPage/>} />
    <Route element={<ProtectedRoute><DashboardLayout/></ProtectedRoute>}>
      <Route path='/dashboard' element={<DashboardPage/>} />
      <Route path='/humanizer' element={<HumanizerPage/>} />
      <Route path='/detector' element={<DetectorPage/>} />
      <Route path='/plagiarism' element={<PlagiarismPage/>} />
      <Route path='/history' element={<HistoryPage/>} />
      <Route path='/profile' element={<ProfilePage/>} />
      <Route path='/pricing' element={<PricingPage/>} />
    </Route>
  </Routes></BrowserRouter></AuthProvider></React.StrictMode>
)
