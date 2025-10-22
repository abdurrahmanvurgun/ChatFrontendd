import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { saveToken } from '../src/lib/auth'

export default function Login() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Keep existing dev behaviour (replace with real backend call if available)
    saveToken('FAKE_TOKEN_FOR_DEV')
    router.push('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-100 p-6">
      <div className="w-full max-w-5xl rounded-3xl shadow-2xl bg-gradient-to-br from-white/80 to-emerald-50/60 backdrop-blur-md overflow-hidden">
        <div className="md:flex">
          <div className="hidden md:flex md:w-1/2 items-center justify-center bg-emerald-50 p-10">
            <div className="space-y-6 text-center">
              <div className="w-24 h-24 mx-auto bg-white rounded-full shadow flex items-center justify-center text-2xl font-bold text-emerald-600">N</div>
              <h2 className="text-3xl font-semibold text-gray-800">Welcome back</h2>
              <p className="mx-auto max-w-xs text-gray-600">Sign in to access your conversations. Clean, fast and private messaging.</p>
            </div>
          </div>

          <div className="w-full md:w-1/2 m-10 p-8 sm:p-12">
            <h3 className="text-2xl font-semibold text-gray-800">Sign in</h3>
            <p className="mt-2 text-sm text-gray-500">Enter your account details to continue</p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Username</label>
                <input value={username} onChange={e => setUsername(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200 shadow-sm" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200 shadow-sm" />
              </div>

              <div className="flex items-center justify-between">
                <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700">Sign in</button>
                <Link href="/register" className="text-sm text-emerald-600 hover:underline">Create account</Link>
              </div>
            </form>

            <div className="mt-6 text-center text-xs text-gray-400">By signing in you agree to our terms and privacy.</div>
          </div>
        </div>
      </div>
    </div>
  )
}
