import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { services, neighborhoods, businessTypes, getServiceBySlug, getNeighborhoodBySlug, getBusinessTypeBySlug, companyInfo } from '@/lib/data'

interface Props {
  params: { 
    service: string
    neighborhood: string
    'business-type': string
  }
}

export async function generateStaticParams() {
  const params: { service: string; neighborhood: string; 'business-type': string }[] = []
  
  // Limit to key neighborhoods and business types to stay within build limits
  const keyNeighborhoods = neighborhoods.slice(0, 15)
  const keyBusinessTypes = businessTypes.slice(0, 10)
  
  for (const service of services.slice(0, 6)) {  // Only top 6 services
    for (const neighborhood of keyNeighborhoods) {
      for (const businessType of keyBusinessTypes) {
        params.push({
          service: service.slug,
          neighborhood: neighborhood.slug,
          'business-type': businessType.slug,
        })
      }
    }
  }
  
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.service)
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  const businessType = getBusinessTypeBySlug(params['business-type'])
  
  if (!service || !neighborhood || !businessType) return {}
  
  return {
    title: `${service.name} for ${businessType.name} in ${neighborhood.name} | LADC`,
    description: `Expert ${service.name.toLowerCase()} for ${businessType.name.toLowerCase()} in ${neighborhood.name}. ${businessType.painPoints[0]}.`,
  }
}

export default function ServiceNeighborhoodBusinessTypePage({ params }: Props) {
  const service = getServiceBySlug(params.service)
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  const businessType = getBusinessTypeBySlug(params['business-type'])
  
  if (!service || !neighborhood || !businessType) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": `${service.fullName} for ${businessType.name}`,
    "provider": {
      "@type": "Organization",
      "name": companyInfo.name,
      "url": companyInfo.url,
      "telephone": companyInfo.phone,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": neighborhood.name,
        "addressRegion": "CA",
        "addressCountry": "US"
      }
    },
    "areaServed": {
      "@type": "Place",
      "name": neighborhood.name
    },
    "description": `${service.description} Specifically designed for ${businessType.name.toLowerCase()}.`,
    "url": `${companyInfo.url}/service/${service.slug}/${neighborhood.slug}/${businessType.slug}`
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href={`/service/${service.slug}`}>{service.name}</Link>
            <span>/</span>
            <Link href={`/service/${service.slug}/${neighborhood.slug}`}>{neighborhood.name}</Link>
            <span>/</span>
            <span>{businessType.name}</span>
          </div>
          <h1>
            {service.name} for<br/>
            <span>{businessType.name}</span><br/>
            <span style={{ fontSize: '0.6em', color: 'var(--text-secondary)' }}>in {neighborhood.name}</span>
          </h1>
          <p className="subtitle">
            {service.description} Specifically tailored for {businessType.name.toLowerCase()} 
            operating in {neighborhood.name}.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="content-block">
              <h2>Digital Marketing for {businessType.name} in {neighborhood.name}</h2>
              <p>{businessType.content}</p>
              
              <p>
                As a {businessType.name.toLowerCase()} in {neighborhood.name}, you face unique challenges. 
                We understand the {businessType.painPoints[0].toLowerCase()}, and we know how to solve it 
                with strategic {service.name.toLowerCase()}.
              </p>

              <h3>Challenges We Solve for {businessType.name}</h3>
              <ul>
                {businessType.painPoints.map((pain, i) => (
                  <li key={i}>{pain}</li>
                ))}
              </ul>

              <h3>How Our {service.name} Helps {businessType.name}</h3>
              <div className="benefits-grid">
                {service.benefits.slice(0, 4).map((benefit, i) => (
                  <div key={i} className="benefit-item">{benefit}</div>
                ))}
              </div>

              <h3>Our Process for {neighborhood.name} {businessType.name}</h3>
              <div className="process-steps">
                {service.process.slice(0, 5).map((step, i) => (
                  <div key={i} className="process-step">
                    <div className="step-number">{i + 1}</div>
                    <div className="step-content">
                      <h4>{step}</h4>
                    </div>
                  </div>
                ))}
              </div>

              <h3>Relevant Search Terms for {neighborhood.name}</h3>
              <p>
                When {businessType.name.toLowerCase()} customers in {neighborhood.name} search online, 
                they use these terms:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                {businessType.keywords.map((kw, i) => (
                  <span key={i} style={{ 
                    background: 'var(--bg-elevated)', 
                    border: '1px solid var(--border)',
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '13px',
                    fontFamily: 'JetBrains Mono, monospace',
                    color: 'var(--accent)'
                  }}>
                    {kw} {neighborhood.name.toLowerCase()}
                  </span>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar">
              <div className="sidebar-card">
                <h3>Get Started</h3>
                <p className="text-secondary" style={{ fontSize: '14px', marginBottom: '16px' }}>
                  Get a custom {service.name} strategy for your {businessType.name.toLowerCase()} in {neighborhood.name}.
                </p>
                <a href="/contact" className="cta-button">Free Consultation →</a>
                <a href="tel:+13105550123" className="cta-button-secondary">
                  Call (310) 555-0123
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Quick Facts</h3>
                <ul className="stats-list">
                  <li>
                    <span className="label">Service</span>
                    <span className="value">{service.name}</span>
                  </li>
                  <li>
                    <span className="label">Industry</span>
                    <span className="value">{businessType.name}</span>
                  </li>
                  <li>
                    <span className="label">Location</span>
                    <span className="value">{neighborhood.name}</span>
                  </li>
                  <li>
                    <span className="label">Population</span>
                    <span className="value">{(neighborhood.population / 1000).toFixed(0)}K</span>
                  </li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Other Industries We Serve</h3>
                <ul className="stats-list">
                  {businessTypes.filter(b => b.slug !== businessType.slug).slice(0, 5).map((b) => (
                    <li key={b.slug}>
                      <Link href={`/service/${service.slug}/${neighborhood.slug}/${b.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                        {b.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other neighborhoods */}
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="container">
          <h2 style={{ marginBottom: '32px' }}>
            More {businessType.name} Locations
          </h2>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
            {neighborhoods.filter(n => n.slug !== neighborhood.slug).slice(0, 12).map((n) => (
              <Link 
                key={n.slug} 
                href={`/service/${service.slug}/${n.slug}/${businessType.slug}`}
                className="card"
              >
                <h3>{n.name}</h3>
                <p className="text-secondary" style={{ fontSize: '13px', marginTop: '8px' }}>
                  {service.name} for {businessType.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to Get Found?</h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '16px auto 32px' }}>
            Get a free digital marketing consultation for your {businessType.name.toLowerCase()} in {neighborhood.name}. 
            We&apos;ll show you exactly how to dominate local search.
          </p>
          <a href="/contact" className="cta-button">Get Free Consultation →</a>
        </div>
      </section>
    </main>
  )
}