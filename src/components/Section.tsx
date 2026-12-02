import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  lede?: string
  children: ReactNode
}

export function Section({ id, title, lede, children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <header className="section-header">
          <h2 id={headingId}>{title}</h2>
          {lede && <p className="section-lede">{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
