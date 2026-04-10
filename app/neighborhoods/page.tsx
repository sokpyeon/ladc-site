import Link from 'next/link'
import type { Metadata } from 'next'
import { neighborhoods, services } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Los Angeles Neighborhoods | Digital Marketing Near You',
  description: 'Browse digital marketing services in all Los Angeles neighborhoods. SEO, PPC, web design, and more available in your area.',
}

export default function NeighborhoodsPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>
            Los Angeles<br/>
            <span>Neighborhoods</span>
          </h1>
          <p className="subtitle">
            Browse digital marketing services in {neighborhoods.length} neighborhoods across Greater Los Angeles. 
            Find expert SEO, PPC, web design, and more near you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {neighborhoods.map((neighborhood) => (
              <div key={neighborhood.slug} className="card">
                <h3>{neighborhood.name}</h3>
                <p className="text-secondary" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {neighborhood.description.substring(0, 100)}...
                </p>
                <div className="card-meta">
                  <span>{neighborhood.city}</span>
                  <span>{(neighborhood.population / 1000).toFixed(0)}K pop.</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
                  {services.slice(0, 4).map((service) => (
                    <Link 
                      key={service.slug}
                      href={`/service/${service.slug}/${neighborhood.slug}`}
                      style={{
                        fontSize: '11px',
                        color: 'var(--accent)',
                        textDecoration: 'none',
                        fontFamily: 'JetBrains Mono, monospace',
                        background: 'var(--bg-elevated)',
                        padding: '4px 8px',
                        borderRadius: '3px',
                      }}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}