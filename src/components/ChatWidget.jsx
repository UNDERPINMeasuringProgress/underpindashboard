import { useEffect, useRef, useState } from 'react'
import { IconX } from './icons.jsx'
import { sendChatMessage } from '../lib/chatApi.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

function ChatWidget({ open, onClose }) {
  const { t } = useLanguage()
  const [messages, setMessages] = useState(() => [{ role: 'assistant', text: t('chat.initial') }])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, sending])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  if (!open) return null

  const handleSend = async (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text || sending) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setSending(true)

    try {
      // Note: the assistant's replies come from chatApi.js's mock FAQ logic,
      // which is English-only for now — only the widget chrome (labels,
      // placeholder, errors) is translated here.
      const reply = await sendChatMessage(text, messages)
      setMessages((prev) => [...prev, { role: 'assistant', text: reply }])
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', text: t('chat.error') }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="chat-widget" role="dialog" aria-label={t('chat.title')}>
      <div className="chat-widget__header">
        <span>{t('chat.title')}</span>
        <button type="button" className="chat-widget__close" onClick={onClose} aria-label={t('chat.close')}>
          <IconX />
        </button>
      </div>

      <div className="chat-widget__messages" ref={listRef}>
        {messages.map((m, i) => (
          <div key={i} className={`chat-bubble chat-bubble--${m.role}`}>
            {m.text}
          </div>
        ))}
        {sending && (
          <div className="chat-bubble chat-bubble--assistant chat-bubble--typing" aria-label="Assistant is typing">
            <span />
            <span />
            <span />
          </div>
        )}
      </div>

      <form className="chat-widget__input" onSubmit={handleSend}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('chat.placeholder')}
        />
        <button type="submit" disabled={sending || !input.trim()}>
          {t('chat.send')}
        </button>
      </form>
    </div>
  )
}

export default ChatWidget
