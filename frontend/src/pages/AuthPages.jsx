import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export function LoginPage() {
  const [email, setEmail] = useState('demo@humanizer.ai'); const [password, setPassword] = useState('Demo123!')
  const { login } = useAuth(); const nav = useNavigate()
  const submit = async (e) => { e.preventDefault(); await login(email, password); nav('/dashboard') }
  return <AuthCard title="Login"><form onSubmit={submit} className="space-y-3"><Input v={email} s={setEmail} ph="Email"/><Input v={password} s={setPassword} ph="Password" t="password"/><button className="w-full bg-brand p-2 rounded-lg">Login</button><Link to="/forgot-password" className="text-sm text-brand">Forgot password?</Link></form></AuthCard>
}

export function RegisterPage() {
  const [name,setName]=useState('Demo User'); const [email,setEmail]=useState('demo@humanizer.ai'); const [password,setPassword]=useState('Demo123!')
  const { register } = useAuth(); const nav = useNavigate()
  const submit = async (e) => { e.preventDefault(); await register({name,email,password}); nav('/login') }
  return <AuthCard title="Register"><form onSubmit={submit} className="space-y-3"><Input v={name} s={setName} ph="Full Name"/><Input v={email} s={setEmail} ph="Email"/><Input v={password} s={setPassword} ph="Password" t="password"/><button className="w-full bg-brand p-2 rounded-lg">Create account</button></form></AuthCard>
}

export const ForgotPasswordPage = () => <AuthCard title="Forgot Password"><p className="text-slate-300">Reset link is sent via secure email workflow.</p></AuthCard>
export const ResetPasswordPage = () => <AuthCard title="Reset Password"><p className="text-slate-300">Token-based password reset form.</p></AuthCard>

function Input({ v, s, ph, t='text' }) { return <input className="w-full p-2 rounded-lg bg-slate-900 border border-slate-700" value={v} onChange={e=>s(e.target.value)} type={t} placeholder={ph} /> }
function AuthCard({ title, children }) { return <div className="max-w-md mx-auto mt-20 card"><h1 className="text-2xl font-bold mb-4">{title}</h1>{children}</div> }
