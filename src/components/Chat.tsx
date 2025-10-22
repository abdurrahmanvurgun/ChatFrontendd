import { useEffect, useState } from 'react'
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr'

export default function Chat({ token }: { token: string }) {
  const [connection, setConnection] = useState<HubConnection | null>(null)
  const [messages, setMessages] = useState<Array<{ from: string; content: string }>>([])
  const [text, setText] = useState('')
  const [target, setTarget] = useState('')

  useEffect(() => {
    if (!token) return

    const url = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000') + '/chathub'
    const conn = new HubConnectionBuilder()
      .withUrl(url, { accessTokenFactory: () => token })
      .configureLogging(LogLevel.Information)
      .withAutomaticReconnect()
      .build()

    conn.start()
      .then(() => console.log('SignalR connected'))
      .catch(err => console.error('SignalR connection error', err))

    conn.on('ReceivePrivateMessage', (sender: string, content: string) => {
      setMessages(m => [...m, { from: sender, content }])
    })

    setConnection(conn)

    return () => {
      conn.stop()
    }
  }, [token])

  const sendPrivate = async () => {
    if (!connection) return
    try {
      await connection.invoke('SendPrivateMessageByUserId', target, text)
      setText('')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-[75vh] p-6 bg-red-100">
      <div className="max-w-7xl mx-auto rounded-3xl shadow-2xl bg-white/60 backdrop-blur-md overflow-hidden">
        <div className="flex">
          {/* Sidebar */}
          <aside className="w-96 bg-gradient-to-b from-white/80 to-emerald-50/50 p-6 border-r border-white/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 font-bold shadow">N</div>
                <div>
                  <div className="text-lg font-semibold">MESSAGE</div>
                  <div className="text-xs text-gray-400">Recent conversations</div>
                </div>
              </div>
              <button className="w-10 h-10 bg-white rounded-full shadow flex items-center justify-center text-emerald-600">+</button>
            </div>

            <div className="mb-4">
              <input placeholder="Search" className="w-full rounded-xl border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-200 shadow-sm" />
            </div>

            <div className="space-y-4">
              {['John Doe', 'Travis Barker', 'Kate Rose', 'Robert Parker', 'Vivienne Marigold'].map((u, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-emerald-50 cursor-pointer">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full shadow-inner" />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{u}</div>
                    <div className="text-xs text-gray-400">Looking forward to discussing...</div>
                  </div>
                  <div className="text-xs text-gray-400">5:38 pm</div>
                </div>
              ))}
            </div>
          </aside>

          {/* Chat area */}
          <section className="flex-1 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xl font-semibold">Alexander Jameson</div>
                <div className="text-xs text-gray-400">Online</div>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <button className="p-2 rounded-md hover:bg-gray-100">🔍</button>
                <button className="p-2 rounded-md hover:bg-gray-100">⋯</button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-1">
              <div className="space-y-4 max-h-[56vh] overflow-y-auto pb-4">
                {messages.map((m, i) => (
                  <div key={i} className={`max-w-[72%] ${m.from === 'me' ? 'ml-auto bg-emerald-600 text-white rounded-2xl rounded-br-md shadow-lg' : 'bg-white border border-gray-100 rounded-2xl shadow-sm'} p-4` }>
                    <div className="text-sm">{m.content}</div>
                    <div className="text-xs text-gray-300 mt-2">{m.from}</div>
                  </div>
                ))}

                <div className="max-w-[72%] bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                  <div className="text-sm text-gray-700">This is a modern townhouse in a quiet neighborhood. It has 3 bedrooms, 2 bathrooms, a spacious kitchen and living room.</div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <div className="h-28 bg-gray-200 rounded-lg shadow-inner" />
                    <div className="h-28 bg-gray-200 rounded-lg shadow-inner" />
                    <div className="h-28 bg-gray-200 rounded-lg flex items-center justify-center text-sm text-gray-600">+3</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <input className="flex-1 rounded-full border border-gray-200 px-4 py-3 focus:outline-none shadow-sm" placeholder="Write a Message" value={text} onChange={e => setText(e.target.value)} />
                <input placeholder="Receiver userId" value={target} onChange={e => setTarget(e.target.value)} className="w-40 rounded-full border border-gray-200 px-4 py-3" />
                <button onClick={sendPrivate} className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-600 text-white shadow-lg">➤</button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
 