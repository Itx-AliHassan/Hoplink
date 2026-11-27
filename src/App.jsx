import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Button } from '@astryxdesign/core/Button'

const HOP_HOST = 'hoplink.vercel.app'

function HoplinkLogo({ compact = false }) {
  return (
    <Link className="brand-mark" to="/" aria-label="Hoplink home">
      <svg viewBox="0 0 40 40" role="img" aria-label="Hoplink route mark">
        <circle cx="8" cy="20" r="4" />
        <circle cx="32" cy="20" r="4" />
        <path d="M12 20h16" />
        <path d="M16 14l8 6-8 6" />
      </svg>
      {!compact && <span>Hoplink</span>}
    </Link>
  )
}

function Navbar() {
  return (
    <header className="topbar">
      <nav className="nav-shell" aria-label="Primary navigation">
        <HoplinkLogo />
        <div className="nav-links">
          <NavLink end to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Home
          </NavLink>
          <NavLink to="/coming-soon" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            Coming Soon
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

function RouteDiagram({ state }) {
  return (
    <div className={`route-diagram route-diagram--${state}`} role="img" aria-label="A destination route being shortened">
      <span className="route-node" aria-hidden="true"><span /></span>
      <span className="route-line" aria-hidden="true"><span /></span>
      <span className="route-hop" aria-hidden="true">hop</span>
      <span className="route-line route-line--end" aria-hidden="true"><span /></span>
      <span className="route-node route-node--end" aria-hidden="true"><span /></span>
    </div>
  )
}

function isValidHttpUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function makeMockSlug(destination) {
  let hash = 0
  for (let i = 0; i < destination.length; i += 1) {
    hash = ((hash << 5) - hash + destination.charCodeAt(i)) | 0
  }
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789'
  let value = Math.abs(hash) || 2048
  let slug = ''
  while (slug.length < 6) {
    slug += alphabet[value % alphabet.length]
    value = Math.floor(value / alphabet.length) || value + 17
  }
  return slug
}

function URLShortener() {
  const [destination, setDestination] = useState('')
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const resultRef = useRef(null)

  async function handleSubmit(event) {
    event.preventDefault()
    const cleanDestination = destination.trim()

    if (!cleanDestination) {
      setStatus('invalid')
      inputRef.current?.focus()
      return
    }

    if (!isValidHttpUrl(cleanDestination)) {
      setStatus('invalid')
      inputRef.current?.focus()
      return
    }

    setStatus('loading')
    setResult('')
    setCopied(false)

    await new Promise((resolve) => window.setTimeout(resolve, 760))
    const slug = makeMockSlug(cleanDestination)
    setResult(`https://${HOP_HOST}/${slug}`)
    setStatus('success')
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="shortener" aria-labelledby="shortener-title">
      <form onSubmit={handleSubmit} noValidate>
        <div className="input-row">
          <label className="sr-only" htmlFor="destination">Destination URL</label>
          <div className={`url-field ${status === 'invalid' ? 'url-field--error' : ''}`}>
            <svg className="url-field__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M10 13a5 5 0 0 0 7.07 0l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15" />
              <path d="M14 11a5 5 0 0 1-7.07 0l-2-2A5 5 0 0 1 12 1.93L13.15 3.08" />
            </svg>
            <input
              ref={inputRef}
              id="destination"
              name="destination"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="Paste a long URL"
              value={destination}
              aria-invalid={status === 'invalid'}
              aria-describedby={status === 'invalid' ? 'url-error' : undefined}
              onChange={(event) => {
                setDestination(event.target.value)
                if (status === 'invalid') setStatus('idle')
              }}
            />
          </div>
          <Button
            label={status === 'loading' ? 'Routing' : 'Make it short'}
            type="submit"
            variant="primary"
            size="lg"
            isLoading={status === 'loading'}
            width={170}
          />
        </div>
        {status === 'invalid' && (
          <p className="field-message field-message--error" id="url-error" role="alert">
            Enter a complete URL beginning with http:// or https://.
          </p>
        )}
      </form>

      {status === 'success' && (
        <div ref={resultRef} className="result-card" role="status" aria-live="polite">
          <div className="result-card__meta">
            <span className="status-dot" aria-hidden="true" />
            <span>Route ready</span>
          </div>
          <div className="result-card__row">
            <a className="short-url" href={result} target="_blank" rel="noreferrer">{result}</a>
            <button className="copy-button" type="button" onClick={handleCopy} aria-label="Copy short link">
              {copied ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>
              )}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

function Home() {
  useEffect(() => {
    document.title = 'Hoplink — Shorten links. Keep moving.'
  }, [])
  return (
    <main id="main" className="home-page" tabIndex="-1">
      <section className="hero" aria-labelledby="shortener-title">
        <div className="hero-kicker">
          <span className="hero-kicker__dot" aria-hidden="true" />
          URL SHORTENER
        </div>
        <h1 id="shortener-title">
          Shorten links.<br />
          <span>Keep moving.</span>
        </h1>
        <p className="hero-copy">Turn one long route into a short, shareable hop.</p>

        <div className="route-stage">
          <RouteDiagram state="idle" />
        </div>

        <URLShortener />
      </section>

      <section className="route-notes" aria-label="Hoplink capabilities">
        <article>
          <span className="note-number">01</span>
          <h2>Short by design</h2>
          <p>A clean route made for messages, posts and prints.</p>
        </article>
        <article>
          <span className="note-number">02</span>
          <h2>Simple to share</h2>
          <p>One generated link, ready to copy and send.</p>
        </article>
        <article>
          <span className="note-number">03</span>
          <h2>Built for the next step</h2>
          <p>The compact interface is ready for a shortening API.</p>
        </article>
      </section>
    </main>
  )
}

function ComingSoon() {
  useEffect(() => {
    document.title = 'Coming Soon — Hoplink'
  }, [])
  return (
    <main id="main" className="sub-page" tabIndex="-1">
      <section className="sub-page__panel" aria-labelledby="coming-title">
        <RouteDiagram state="pending" />
        <p className="page-code">ROUTE 02</p>
        <h1 id="coming-title">This stop is<br /><span>coming soon.</span></h1>
        <p>More Hoplink tools are on the way. For now, this route returns to the shortener.</p>
        <Link className="text-action" to="/">Return to Home <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  )
}

function NotFound() {
  useEffect(() => {
    document.title = '404 — Off route | Hoplink'
  }, [])
  return (
    <main id="main" className="sub-page sub-page--404" tabIndex="-1">
      <section className="sub-page__panel" aria-labelledby="not-found-title">
        <div className="broken-route" aria-hidden="true">
          <span />
          <b>404</b>
          <span />
        </div>
        <p className="page-code">OFF ROUTE</p>
        <h1 id="not-found-title">This address<br /><span>found no stop.</span></h1>
        <p>The route ended before reaching a destination.</p>
        <Link className="text-action" to="/">Back to Hoplink <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <HoplinkLogo compact />
      <p>© {new Date().getFullYear()} Hoplink</p>
      <p className="footer__route">One route. One destination.</p>
    </footer>
  )
}

function RouteFocus() {
  const location = useLocation()
  const isFirstRoute = useRef(true)
  useEffect(() => {
    if (isFirstRoute.current) {
      isFirstRoute.current = false
      return
    }
    window.scrollTo(0, 0)
    const main = document.querySelector('#main')
    main?.focus({ preventScroll: true })
  }, [location.pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteFocus />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
