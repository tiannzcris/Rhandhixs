import { useEffect, useRef, useState } from 'react'
import { navigation, profile } from '../content'
import Icon from './Icon'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0 },
    )
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const onOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1000px)')
    const onResize = () => {
      if (desktop.matches) setOpen(false)
    }
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutside)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutside)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header className="site-header" ref={header}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label={`${profile.brand}, home`}
        >
          {profile.brand}
          <span>.</span>
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav
          id="main-navigation"
          className={`navigation ${open ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              className={id === 'contact' ? 'nav-contact' : ''}
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => {
                setOpen(false)
                document.getElementById(id)?.focus({ preventScroll: true })
              }}
            >
              {label}
              {id === 'contact' && <Icon name="arrow" />}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
