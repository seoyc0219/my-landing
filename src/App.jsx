import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function Header() {
  return (
    <header className="site-header leather-surface">
      <a className="brand" href="#home" aria-label={content.header.homeLabel}>
        <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
        <span>{content.brand}</span>
      </a>
      <nav className="main-nav" aria-label={content.header.navLabel}>
        {content.navigation.map((item) => (
          <a key={item.id} href={`#${item.id}`}>{item.label}</a>
        ))}
      </nav>
      <a className="header-cta" href="#waitlist">{content.header.cta}</a>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero leather-surface" id="home">
      <figure className="hero-room-photo">
        <img src={content.hero.archiveImage} alt={content.hero.archiveImageAlt} />
        <figcaption>{content.hero.archiveCaption}</figcaption>
      </figure>
      <div className="hero-vignette" aria-hidden="true" />
      <div className="hero-content section-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span />{content.hero.eyebrow}</p>
          <h1>{content.hero.title}</h1>
          <h2>{content.hero.subtitle}</h2>
          <p className="hero-description">{content.hero.description}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#waitlist">{content.waitlist.heroCta}</a>
            <a className="text-link" href="#booking">{content.hero.secondaryCta}<span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="hero-note">
          <img src={content.hero.noteImage} alt={content.hero.noteImageAlt} />
          <figcaption>{content.hero.noteCaption}</figcaption>
        </figure>
        <div className="hero-stamp" aria-label={content.hero.stamp}>
          <span>{content.hero.stamp}</span>
        </div>
        <div className="hero-ticket">
          <span>{content.hero.ticketLabel}</span>
          <strong>{content.hero.ticketNumber}</strong>
        </div>
      </div>
      <a className="scroll-cue" href="#pain-points" aria-label={content.hero.scrollLabel}>
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

function PainPoints() {
  return (
    <section className="content-section evidence-section paper-surface" id="pain-points">
      <div className="section-shell">
        <SectionHeading {...content.painPoints} centered />
        <div className="evidence-grid">
          {content.painPoints.cards.map((card) => (
            <article className="evidence-note" key={card.number}>
              <span className="evidence-number">{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="ink-stamp">{card.stamp}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ThemeFiles() {
  return (
    <section className="content-section theme-section paper-surface" id="themes">
      <div className="section-shell">
        <SectionHeading {...content.themes} />
        <div className="case-file-grid">
          {content.themes.cards.map((card) => (
            <article className="case-file" key={card.number}>
              <div className="case-file-header">
                <span>{card.number}</span>
                <span className="case-file-stamp">{card.stamp}</span>
              </div>
              <figure className="case-photo">
                <img src={card.image} alt={card.imageAlt} />
                <figcaption>{content.themes.fileLabel}</figcaption>
              </figure>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <ul className="paper-tags">
                {card.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function BookingCalendar() {
  return (
    <section className="content-section booking-section leather-surface" id="booking">
      <div className="section-shell booking-layout">
        <SectionHeading {...content.booking} />
        <div className="calendar-stage">
          <div className="desk-calendar" role="img" aria-label={content.booking.previewLabel}>
            <div className="calendar-binding" aria-hidden="true" />
            <div className="calendar-heading">
              <span>{content.booking.previewLabel}</span>
              <strong>{content.booking.monthLabel}</strong>
            </div>
            <div className="calendar-grid">
              {content.booking.weekdayLabels.map((day) => (
                <span className="calendar-weekday" key={day}>{day}</span>
              ))}
              {content.booking.calendarDays.map((day) => (
                <span
                  className={`calendar-day${day.type ? ` calendar-day-${day.type}` : ''}`}
                  key={day.day}
                >
                  {day.day}
                </span>
              ))}
            </div>
            <div className="calendar-legend">
              {content.booking.legend.map((item) => (
                <span key={item.type}>
                  <i className={`legend-mark legend-mark-${item.type}`} aria-hidden="true" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <aside className="calendar-note">
            <span className="note-pin" aria-hidden="true" />
            <span className="note-label">{content.booking.noteTitle}</span>
            <p>{content.booking.note}</p>
            <span className="calendar-stamp">{content.booking.stamp}</span>
          </aside>
        </div>
      </div>
    </section>
  )
}

function LockCollection() {
  return (
    <section className="content-section collection-section paper-surface" id="collection">
      <div className="section-shell collection-layout">
        <div className="collection-copy">
          <SectionHeading {...content.collection} />
          <span className="collection-tag">{content.collection.tag}</span>
          <a className="text-link dark-link" href="#escape">
            {content.escape.cta}<span aria-hidden="true">↗</span>
          </a>
          <a
            className="image-credit"
            href={content.collection.creditUrl}
            target="_blank"
            rel="noreferrer"
          >
            {content.collection.creditLabel}
          </a>
          <a
            className="image-credit license-credit"
            href={content.collection.licenseUrl}
            target="_blank"
            rel="noreferrer"
          >
            {content.collection.licenseLabel}
          </a>
        </div>
        <div className="collection-display">
          <figure className="lock-polaroid">
            <img src={content.collection.image} alt={content.collection.imageAlt} />
            <figcaption>{content.collection.caption}</figcaption>
          </figure>
          <figure className="lock-detail">
            <img src={content.collection.secondImage} alt={content.collection.secondImageAlt} />
          </figure>
          <span className="display-pin" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

function PlayerJournal() {
  return (
    <section className="content-section journal-section leather-surface" id="journal">
      <div className="section-shell">
        <SectionHeading {...content.journal} centered />
        <div className="journal-board">
          <figure className="journal-photo">
            <img src={content.journal.image} alt={content.journal.imageAlt} />
            <figcaption>{content.journal.noteLabel}</figcaption>
          </figure>
          <div className="journal-notes">
            {content.journal.cards.map((card) => (
              <article className="journal-note paper-surface" key={card.number}>
                <span className="journal-number">{card.number}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
                <span className="journal-stamp">{card.stamp}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MiniEscape() {
  return (
    <section className="content-section escape-section paper-surface" id="escape">
      <div className="section-shell escape-layout">
        <figure className="escape-photo">
          <img src={content.escape.image} alt={content.escape.imageAlt} />
          <figcaption>{content.escape.imageLabel}</figcaption>
        </figure>
        <div className="escape-copy">
          <SectionHeading {...content.escape} />
          <div className="sealed-note">
            <span className="sealed-note-label">{content.escape.miniTitle}</span>
            <p>{content.escape.miniDescription}</p>
            <span className="wax-seal" aria-hidden="true">방</span>
          </div>
          <a className="button button-paper" href="#collection">{content.escape.cta}</a>
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="content-section faq-section paper-surface" id="faq">
      <div className="section-shell faq-shell">
        <SectionHeading {...content.faq} />
        <div className="faq-list">
          {content.faq.questions.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-number">0{index + 1}</span>
                <span className="faq-question">{item.question}</span>
                <span className="faq-toggle" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Launch() {
  return (
    <section className="launch-section leather-surface" id="launch">
      <div className="launch-content">
        <p className="eyebrow"><span />{content.launch.eyebrow}</p>
        <h2>{content.launch.title}</h2>
        <p>{content.launch.description}</p>
        <a className="privacy-link" href="#privacy">
          {content.launch.privacyLink}<span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="launch-seal" aria-hidden="true">
        <span>{content.launch.stampTop}</span>
        <strong>{content.launch.stampMain}</strong>
        <span>{content.launch.stampBottom}</span>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer paper-surface" id="privacy">
      <div className="section-shell footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
          <span>{content.brand}</span>
        </a>
        <span>{content.footer.copyright}</span>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <ThemeFiles />
        <BookingCalendar />
        <LockCollection />
        <PlayerJournal />
        <MiniEscape />
        <Launch />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}

export default App
