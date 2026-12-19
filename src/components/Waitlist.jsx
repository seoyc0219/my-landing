import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'bangbang-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === null) return []

  const emails = JSON.parse(stored)
  if (!Array.isArray(emails) || emails.some((email) => typeof email !== 'string')) {
    throw new TypeError('Invalid waitlist data')
  }

  return [...new Set(emails.map((email) => email.trim().toLowerCase()).filter(Boolean))]
}

function Waitlist() {
  const [initialStorageState] = useState(() => {
    try {
      return { count: readWaitlist().length, message: '', messageType: '' }
    } catch {
      return {
        count: 0,
        message: content.waitlist.storageError,
        messageType: 'error',
      }
    }
  })
  const [email, setEmail] = useState('')
  const [count, setCount] = useState(initialStorageState.count)
  const [message, setMessage] = useState(initialStorageState.message)
  const [messageType, setMessageType] = useState(initialStorageState.messageType)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      setMessageType('error')
      return
    }

    try {
      const emails = readWaitlist()
      if (emails.includes(normalizedEmail)) {
        setMessage(content.waitlist.duplicate)
        setMessageType('notice')
        return
      }

      const updatedEmails = [...emails, normalizedEmail]
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setCount(updatedEmails.length)
      setMessage(content.waitlist.done)
      setMessageType('success')
      setEmail('')
    } catch {
      setMessage(content.waitlist.storageError)
      setMessageType('error')
    }
  }

  return (
    <section className="content-section waitlist-section paper-surface" id="waitlist">
      <div className="section-shell waitlist-layout">
        <div className="waitlist-copy">
          <p className="eyebrow"><span />{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="section-description">{content.waitlist.description}</p>
          <p className="waitlist-storage-note">{content.waitlist.storageNotice}</p>
        </div>
        <div className="waitlist-card">
          <span className="waitlist-card-label">{content.waitlist.cardLabel}</span>
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="waitlist-email">
              {content.waitlist.emailLabel}
            </label>
            <input
              id="waitlist-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              aria-describedby="waitlist-feedback"
              placeholder={content.waitlist.placeholder}
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setMessage('')
                setMessageType('')
              }}
            />
            <button type="submit">{content.waitlist.submit}</button>
          </form>
          <p
            className={`waitlist-message waitlist-message-${messageType}`}
            id="waitlist-feedback"
            aria-live="polite"
          >
            {message}
          </p>
          <p className="waitlist-count" aria-live="polite">
            <span>{content.waitlist.countLabel}</span>
            <strong>{count}</strong>
            <span>{content.waitlist.countUnit}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
