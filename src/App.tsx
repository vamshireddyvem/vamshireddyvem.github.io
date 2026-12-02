import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Section } from './components/Section'
import { Skills } from './components/Skills'
import { profile } from './data/profile'
import { useTheme } from './hooks/useTheme'

const YEAR = new Date().getFullYear()

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main" tabIndex={-1}>
        <span id="top" />
        <Hero />

        <Section id="about" title="About">
          <div className="prose">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience" lede="Five roles since 2019, most recent first.">
          <Experience />
        </Section>

        <Section id="skills" title="Skills" lede="Grouped by where I use them. Each one shows up in the roles above.">
          <Skills />
        </Section>

        <Section id="projects" title="Projects" lede="What I'm building and learning outside of client work.">
          <Projects />
        </Section>

        <Section id="education" title="Education">
          <Education />
        </Section>

        <Section id="contact" title="Get in touch">
          <Contact />
        </Section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © {YEAR} {profile.name}. Built with React, TypeScript, and Vite.
          </p>
          <a href={profile.sourceUrl}>View the source code</a>
        </div>
      </footer>
    </>
  )
}
