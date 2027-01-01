import Icon, { Brand } from './components/Icon'
import PrimaryButton from './components/PrimaryButton'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { currentToken, login, logout, subscribe, tokenExpiry } from './store/session'

export default function LoginForm({ children }) {
  const token = useSyncExternalStore(subscribe, currentToken)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!token) return
    const timer = setTimeout(() => { if (!currentToken()) logout() }, Math.max(0, tokenExpiry(token) - Date.now()))
    return () => clearTimeout(timer)
  }, [token])

  async function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    setBusy(true)
    setError('')
    try {
      await login(fields.get('username'), fields.get('password'))
    } catch (e) {
      setError(e.response?.status === 401 ? 'Username atau password salah.' : 'Login gagal. Periksa koneksi ke server.')
    } finally {
      setBusy(false)
    }
  }

  if (token) return <div key={token}>{children}</div>

  return (
    <main className="grid min-h-screen place-items-center p-5 sm:p-10">
      <div className="login-shell">
        <section className="login-art">
          <Brand />
          <div className="mt-16 hidden md:block">
            <p className="eyebrow text-blue-200">Monitoring IoT</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
              Semua sensor<br />dalam satu<br /><span className="text-blue-300">tampilan.</span>
            </h2>
          </div>
          <svg className="wave" aria-hidden="true" viewBox="0 0 600 280" preserveAspectRatio="none">
            {Array.from({ length: 32 }, (_, i) => (
              <path key={i} d={`M-10 ${75 + i * 5} C210 ${395 - i * 11} 350 ${-95 + i * 13} 610 ${68 + i * 5}`} />
            ))}
          </svg>
        </section>
        <form onSubmit={submit} className="grid content-center gap-5 p-6 sm:p-10 lg:p-16">
          <div className="mb-2">
            <h1 className="text-3xl font-semibold tracking-tight">Selamat datang</h1>
            <p className="mt-2 text-sm text-slate-600">Masuk ke SensorNodes untuk memantau perangkat.</p>
          </div>
          <label className="field">
            Username
            <span>
              <Icon name="user" />
              <input name="username" autoComplete="username" required placeholder="Masukkan username" />
            </span>
          </label>
          <label className="field">
            Password
            <span>
              <Icon name="lock" />
              <input name="password" type="password" autoComplete="current-password" required placeholder="Masukkan password" />
            </span>
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <PrimaryButton type="submit" disabled={busy} className="mt-2">
            {busy ? 'Memeriksa…' : 'Masuk'} <Icon name="arrow" />
          </PrimaryButton>
        </form>
      </div>
    </main>
  )
}
