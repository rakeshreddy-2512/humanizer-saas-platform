import { Link, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function DashboardLayout() {
  const { logout } = useAuth()
  return (
    <div className="min-h-screen grid md:grid-cols-[260px_1fr]">
      <aside className="glass m-4 rounded-2xl p-4 space-y-3">
        <h2 className="text-xl font-bold">Humanizer Pro</h2>
        {['dashboard', 'humanizer', 'detector', 'plagiarism', 'history', 'profile', 'pricing'].map((x) => <Link key={x} className="block text-slate-200 hover:text-white" to={`/${x}`}>{x}</Link>)}
        <button onClick={logout} className="mt-5 w-full bg-rose-500 rounded-lg p-2">Logout</button>
      </aside>
      <main className="p-6"><Outlet /></main>
    </div>
  )
}
