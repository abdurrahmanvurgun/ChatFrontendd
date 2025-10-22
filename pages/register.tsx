import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { saveToken } from '../src/lib/auth'

export default function Register() {
  const router = useRouter()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: replace with real register call
    saveToken('FAKE_TOKEN_FOR_DEV')
    router.push('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 to-emerald-50 p-6">
      <div className="w-full max-w-3xl rounded-2xl shadow-xl bg-white/80 backdrop-blur-md overflow-hidden p-6">
        <h2 className="text-2xl font-semibold text-gray-800">Create your account</h2>
        <p className="mt-2 text-sm text-gray-600">Get started — it's free and only takes a minute.</p>

        <form onSubmit={submit} className="mt-6 grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full name</label>
            <input value={displayName} onChange={e => setDisplayName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input value={username} onChange={e => setUsername(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700">Create account</button>
            <Link href="/login" className="text-sm text-emerald-600 hover:underline">Already have an account?</Link>
          </div>
        </form>
      </div>
    </div>
  )
}
