import { useEffect } from 'react'
import { initLenis } from './lib/motion'
import { hero, site } from './content'

export default function App() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="water">
        <main id="main">
          <section id="top" className="section">
            <div className="wrap">
              <h1 className="display text-[clamp(3.5rem,13vw,11rem)]">
                {hero.title.map((line) => (
                  <span key={line} className="press-line">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="lede measure mt-8">{hero.lead}</p>
              <p className="measure mt-4 text-silt">{hero.body}</p>
              <p className="readout mt-6 text-sm text-glow">{site.name}</p>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
