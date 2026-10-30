import { useEffect, useRef, useState } from 'react'
import { profile } from '../content'
import Icon from './Icon'

export default function Contact() {
  const [status, setStatus] = useState('')
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(
    () => () => {
      if (timeout.current) clearTimeout(timeout.current)
    },
    [],
  )
  const copyEmail = async () => {
    if (timeout.current) clearTimeout(timeout.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied to clipboard.')
      timeout.current = setTimeout(() => setStatus(''), 5000)
    } catch {
      setStatus(
        'Copy is unavailable. Select the email address to copy it, or use the email link.',
      )
    }
  }
  return (
    <section
      className="contact section-dark"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">
            <span>07 /</span> Get in touch
          </p>
          <h2 id="contact-title">
            Let’s start a<br />
            <em>conversation.</em>
          </h2>
          <p className="contact-intro">
            Have a question about my work or studies?
            <br />
            You can reach me by email.
          </p>
        </div>
        <div className="contact-details">
          <span className="contact-star" aria-hidden="true">
            ✳
          </span>
          <p className="eyebrow">Say hello</p>
          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <Icon name="arrow" />
          </a>
          <button className="copy-email" type="button" onClick={copyEmail}>
            <Icon name={status.startsWith('Email copied') ? 'check' : 'copy'} />
            {status.startsWith('Email copied')
              ? 'Email copied'
              : 'Copy email address'}
          </button>
          <p className="copy-status" role="status" aria-live="polite">
            {status}
          </p>
          <p className="contact-location">
            <Icon name="pin" />
            {profile.location}
          </p>
          {profile.showPhone && (
            <a className="phone-link" href={`tel:${profile.phoneHref}`}>
              {profile.phone}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
