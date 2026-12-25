import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { serverUrl } from '../App.jsx'
import Nav from '../components/Nav.jsx'

const Home = () => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [sending, setSending] = useState(false)

  const messagesEndRef = useRef(null)

  const handleSend = async(event) => {
    event.preventDefault()
    const text = message.trim()
    if(!text || sending)return

    setMessage("")
    setMessages((current) => [...current, { role: 'user', content: text }])
    setSending(true)

    try {
      const {data} = await axios.post(`${serverUrl}/api/agent/chat`,
        {message: text},
        {withCredentials: true}
      )

      setMessages((current) => [ ...current, {role:"assistant", content: data.reply}])
    } catch (error) {
      setMessages((current) => [ ...current, {role:"assistant", content: 'Sorry, I could not get a reply.'}])
    }
    finally {
    setSending(false)
  }
  }
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100">
      <Nav />
      <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col p-4">
        <div className="mb-4 flex-1 space-y-3 overflow-y-auto rounded-lg bg-white p-4 shadow [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {messages.map(({ role, content }, index) => (
            <p key={index} className={role === 'user' ? 'ml-auto w-fit max-w-[80%] rounded-lg bg-blue-600 px-4 py-2 text-white' : 'w-fit max-w-[80%] rounded-lg bg-gray-200 px-4 py-2 text-gray-900'}>
              {content}
            </p>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSend} className="flex shrink-0 gap-2">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Type a message..."
            className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-500"
          />
          <button type="submit" className="rounded-lg bg-gray-600 px-5 py-3 text-white hover:bg-gray-800 cursor-pointer duration-300 transition-all">
            Send
          </button>
        </form>
      </main>
    </div>
  )
}

export default Home
