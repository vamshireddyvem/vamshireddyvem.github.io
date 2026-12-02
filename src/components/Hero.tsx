import { profile } from '../data/profile'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      <div className="container hero-grid">
        <div className="hero-main">
          <h1 id="hero-name" className="hero-name">
            {profile.name}
          </h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-intro">{profile.intro}</p>

          <div className="actions">
            <a className="button button-primary" href={`mailto:${profile.contact.email}`}>
              Email me
            </a>
            <a className="button" href="#experience">
              See my experience
            </a>
            {profile.resumeUrl && (
              <a className="button" href={profile.resumeUrl} download>
                Download resume
              </a>
            )}
          </div>

          <p className="keyboard-hint">
            Using a keyboard? Press <kbd>Tab</kbd> to move through the page. Every link and button shows where you
            are.
          </p>
        </div>

        <aside className="glance" aria-labelledby="glance-heading">
          <h2 id="glance-heading" className="glance-heading">
            At a glance
          </h2>
          <dl>
            {profile.glance.map((row) => (
              <div className="glance-row" key={row.term}>
                <dt>{row.term}</dt>
                <dd>{row.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}
