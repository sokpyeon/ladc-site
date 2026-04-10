import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { services, neighborhoods, getServiceBySlug } from '@/lib/data'

interface Props {
  params: { service: string }
}

export async function generateStaticParams() {
  return services.map((service) => ({
    service: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.service)
  if (!service) return {}
  
  return {
    title: `${service.fullName} in Los Angeles | ${service.name} Agency`,
    description: `Expert ${service.name.toLowerCase()} services in Los Angeles. ${service.description}`,
  }
}

export default function ServicePage({ params }: Props) {
  const service = getServiceBySlug(params.service)
  if (!service) notFound()

  return (
    <main>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{service.name}</span>
          </div>
          <h1>
            {service.fullName}<br/>
            <span>in Los Angeles</span>
          </h1>
          <p className="subtitle">{service.description}</p>
        </div>
      </section>

      {/* Benefits & Process */}
      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="content-block">
              <h2>Why {service.name} Matters</h2>
              <p>{service.description}</p>
              
              <h3>What You Get</h3>
              <div className="benefits-grid">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="benefit-item">{benefit}</div>
                ))}
              </div>

              <h3>Our {service.name} Process</h3>
              <div className="process-steps">
                {service.process.map((step, i) => (
                  <div key={i} className="process-step">
                    <div className="step-number">{i + 1}</div>
                    <div className="step-content">
                      <h4>{step}</h4>
                      <p>Expert implementation at every step</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar">
              <div className="sidebar-card">
                <h3>Get Started</h3>
                <a href="/contact" className="cta-button">Free Consultation →</a>
                <a href="tel:+13105550123" className="cta-button-secondary">
                  Call (310) 555-0123
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Popular Locations</h3>
                <ul className="stats-list">
                  {neighborhoods.slice(0, 8).map((n) => (
                    <li key={n.slug}>
                      <Link href={`/service/${service.slug}/${n.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                        <span className="label">{n.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="container">
          <h2 style={{ marginBottom: '32px' }}>Browse {service.name} by Location</h2>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
            {neighborhoods.map((neighborhood) => (
              <Link 
                key={neighborhood.slug} 
                href={`/service/${service.slug}/${neighborhood.slug}`}
                className="card"
              >
                <h3>{neighborhood.name}</h3>
                <p className="text-secondary" style={{ fontSize: '13px', marginTop: '8px' }}>
                  {service.name} services
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}