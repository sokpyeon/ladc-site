import Link from 'next/link'
import { neighborhoods, services, businessTypes, cities } from '@/lib/data'

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="index-hero">
        <div className="container">
          <div className="logo">// LADC.DIGITAL</div>
          <h1>
            Digital Marketing<br/>
            <span>That Actually Works</span>
          </h1>
          <p>
            Los Angeles&apos; premier digital marketing agency. We help local businesses 
            dominate search, convert more customers, and scale with confidence.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="container">
        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-value">500+</div>
            <div className="stat-label">Pages</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">78</div>
            <div className="stat-label">Neighborhoods</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">12</div>
            <div className="stat-label">Services</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">20</div>
            <div className="stat-label">Industries</div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="index-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="cards-grid">
            {services.map((service) => (
              <Link key={service.slug} href={`/service/${service.slug}`} className="card">
                <div className="card-header">
                  <div className="card-icon">📊</div>
                  <h3>{service.name}</h3>
                </div>
                <p>{service.description.substring(0, 120)}...</p>
                <div className="card-meta">
                  <span>→ View all {service.name} pages</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods Section */}
      <section className="index-section">
        <div className="container">
          <h2>Los Angeles Neighborhoods</h2>
          <div className="cards-grid">
            {neighborhoods.slice(0, 24).map((neighborhood) => (
              <Link 
                key={neighborhood.slug} 
                href={`/service/seo/${neighborhood.slug}`} 
                className="card"
              >
                <h3>{neighborhood.name}</h3>
                <p className="text-secondary" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {neighborhood.description.substring(0, 80)}...
                </p>
              </Link>
            ))}
          </div>
          {neighborhoods.length > 24 && (
            <div style={{ textAlign: 'center', marginTop: '32px' }}>
              <Link href="/neighborhoods" className="cta-button-secondary" style={{ display: 'inline-block' }}>
                View All {neighborhoods.length} Neighborhoods →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Business Types Section */}
      <section className="index-section">
        <div className="container">
          <h2>Industries We Serve</h2>
          <div className="cards-grid">
            {businessTypes.map((type) => (
              <Link 
                key={type.slug} 
                href={`/industry/${neighborhoods[0].slug}/${type.slug}`} 
                className="card"
              >
                <h3>{type.name}</h3>
                <p className="text-secondary" style={{ fontSize: '14px', marginTop: '8px' }}>
                  {type.painPoints[0]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="index-section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to Dominate Your Market?</h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '16px auto 32px' }}>
            Get a free digital marketing audit and discover how we can help you 
            rank #1 on Google, generate more leads, and grow your business.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/contact" className="cta-button">Get Free Audit →</a>
            <Link href="/service/seo/downtown-los-angeles" className="cta-button-secondary">
              See Example Page
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}