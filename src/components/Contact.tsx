import { useState } from 'react'
import { profile } from '../data/profile'

type CopyState = 'idle' | 'copied' | 'failed'

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const { email, linkedin, github } = profile.contact

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyState('copied')
    } catch {
      setCopyState('failed')
    }
  }

  return (
    <div className="contact">
      <p className="contact-text">
        I'm looking for frontend roles, remote or hybrid, anywhere in the US. Email is the fastest way to reach me.
      </p>

      <p className="contact-email">
        <a href={`mailto:${email}`}>{email}</a>
      </p>

      <div className="actions">
        <button type="button" className="button" onClick={copyEmail}>
          {copyState === 'copied' ? 'Email copied' : 'Copy email'}
        </button>
        <a className="button" href={linkedin}>
          LinkedIn
        </a>
        <a className="button" href={github}>
          GitHub
        </a>
      </div>

      <p className="copy-status" role="status">
        {copyState === 'copied' && 'Email address copied to your clipboard.'}
        {copyState === 'failed' && "Couldn't copy. Select the email address above and copy it instead."}
      </p>
    </div>
  )
}
