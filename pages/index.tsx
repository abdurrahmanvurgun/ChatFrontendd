import Link from 'next/link'
import { useEffect, useState } from 'react'
import Chat from '../src/components/Chat'
import { getToken } from '../src/lib/auth'

export default function Home() {
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    setToken(getToken())
  }, [])

  return (
    <main style={{ padding: 20 }}>
      <h1>Chat Frontend (Next.js)</h1>
      {!token ? (
        <Link href="/login">Login</Link>
      ) : (
        <Chat token={token} />
      )}
    </main>
  )
}
