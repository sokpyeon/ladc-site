import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { services, neighborhoods, businessTypes, getNeighborhoodBySlug, getBusinessTypeBySlug, companyInfo } from '@/lib/data'

interface Props {
  params: { 
    neighborhood: string
    'business-type': string
  }
}

export async function generateStaticParams() {
  const params: { neighborhood: string; 'business-type': string }[] = []
  
  // Limit to key neighborhoods to keep build manageable
  const keyNeighborhoods = neighborhoods.slice(0, 20)
  
  for (const neighborhood of keyNeighborhoods) {
    for (const businessType of businessTypes) {
      params.push({
        neighborhood: neighborhood.slug,
        'business-type': businessType.slug,
      })
    }
  }
  
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  const businessType = getBusinessTypeBySlug(params['business-type'])
  
  if (!neighborhood || !businessType) return {}
  
  return {
    title: `${businessType.name} Marketing in ${neighborhood.name} | LADC`,
    description: `Digital marketing for ${businessType.name.toLowerCase()} in ${neighborhood.name}. ${businessType.painPoints[0]}.`,
  }
}

export default function NeighborhoodBusinessTypePage({ params }: Props) {
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  const businessType = getBusinessTypeBySlug(params['business-type'])
  
  if (!neighborhood || !businessType) notFound()

  return (
    <main>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>{neighborhood.name}</span>
            <span>/</span>
            <span>{businessType.name}</span>
          </div>
          <h1>
            <span>{businessType.name}</span><br/>
            Marketing in<br/>
            <span>{neighborhood.name}</span>
          </h1>
          <p className="subtitle">
            Complete digital marketing solutions for {businessType.name.toLowerCase()} in {neighborhood.name}. 
            SEO, PPC, web design, social media, and more.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="content-block">
              <h2>{businessType.name} Marketing in {neighborhood.name}</h2>
              <p>{businessType.content}</p>
              
              <p>
                Operating a {businessType.name.toLowerCase()} in {neighborhood.name} means competing in a 
                unique market. The {neighborhood.name} area presents specific opportunities and challenges 
                that require targeted digital strategies.
              </p>

              <h3>Key Challenges for {neighborhood.name} {businessType.name}</h3>
              <ul>
                {businessType.painPoints.map((pain, i) => (
                  <li key={i}>{pain}</li>
                ))}
              </ul>

              <h3>Our Digital Marketing Services for {businessType.name}</h3>
              <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {services.slice(0, 6).map((service) => (
                  <Link 
                    key={service.slug} 
                    href={`/service/${service.slug}/${neighborhood.slug}/${businessType.slug}`}
                    className="card"
                  >
                    <h4>{service.name}</h4>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                      {service.description.substring(0, 80)}...
                    </p>
                  </Link>
                ))}
              </div>

              <h3>How Customers Find {businessType.name} in {neighborhood.name}</h3>
              <p>Your potential customers are searching with these terms:</p>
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
                <h3>Get a Free Marketing Audit</h3>
                <p className="text-secondary" style={{ fontSize: '14px', marginBottom: '16px' }}>
                  See how your {businessType.name.toLowerCase()} can dominate {neighborhood.name} search.
                </p>
                <a href="/contact" className="cta-button">Get Free Audit →</a>
                <a href="tel:+13105550123" className="cta-button-secondary">
                  Call (310) 555-0123
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Marketing Services</h3>
                <ul className="stats-list">
                  {services.slice(0, 6).map((service) => (
                    <li key={service.slug}>
                      <Link href={`/service/${service.slug}/${neighborhood.slug}/${businessType.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                        {service.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Other Industries in {neighborhood.name}</h3>
                <ul className="stats-list">
                  {businessTypes.filter(b => b.slug !== businessType.slug).slice(0, 6).map((b) => (
                    <li key={b.slug}>
                      <Link href={`/industry/${neighborhood.slug}/${b.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                        {b.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Other Locations</h3>
                <ul className="stats-list">
                  {neighborhoods.filter(n => n.slug !== neighborhood.slug).slice(0, 6).map((n) => (
                    <li key={n.slug}>
                      <Link href={`/industry/${n.slug}/${businessType.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                        {n.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Ready to Market Your {businessType.name}?</h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '16px auto 32px' }}>
            Get a free consultation and custom marketing strategy for your {businessType.name.toLowerCase()} in {neighborhood.name}.
          </p>
          <a href="/contact" className="cta-button">Get Free Consultation →</a>
        </div>
      </section>
    </main>
  )
}