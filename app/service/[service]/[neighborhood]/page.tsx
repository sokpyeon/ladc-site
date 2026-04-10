import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { services, neighborhoods, businessTypes, getServiceBySlug, getNeighborhoodBySlug, companyInfo } from '@/lib/data'

interface Props {
  params: { 
    service: string
    neighborhood: string
  }
}

export async function generateStaticParams() {
  const params: { service: string; neighborhood: string }[] = []
  
  for (const service of services) {
    for (const neighborhood of neighborhoods) {
      params.push({
        service: service.slug,
        neighborhood: neighborhood.slug,
      })
    }
  }
  
  return params
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getServiceBySlug(params.service)
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  
  if (!service || !neighborhood) return {}
  
  return {
    title: `${service.name} in ${neighborhood.name} | LADC`,
    description: `Expert ${service.name.toLowerCase()} services for ${neighborhood.name} businesses. ${neighborhood.description}`,
  }
}

export default function ServiceNeighborhoodPage({ params }: Props) {
  const service = getServiceBySlug(params.service)
  const neighborhood = getNeighborhoodBySlug(params.neighborhood)
  
  if (!service || !neighborhood) notFound()

  // Generate JSON-LD for this specific page
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `${service.fullName} in ${neighborhood.name}`,
    "description": `${service.description} Serving ${neighborhood.name}, ${neighborhood.city}.`,
    "url": `${companyInfo.url}/service/${service.slug}/${neighborhood.slug}`,
    "telephone": companyInfo.phone,
    "email": companyInfo.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": neighborhood.name,
      "addressRegion": "CA",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": neighborhood.lat,
      "longitude": neighborhood.lng
    },
    "areaServed": {
      "@type": "Place",
      "name": neighborhood.name
    },
    "priceRange": companyInfo.priceRange,
    "openingHours": companyInfo.openingHours,
    "serviceType": service.fullName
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
            <span>{neighborhood.name}</span>
          </div>
          <h1>
            {service.name} in<br/>
            <span>{neighborhood.name}</span>
          </h1>
          <p className="subtitle">
            Expert {service.name.toLowerCase()} services for {neighborhood.name} businesses. 
            Dominate local search and attract more customers in your area.
          </p>
        </div>
      </section>

      {/* About This Area */}
      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="content-block">
              <h2>About {neighborhood.name}</h2>
              <p>{neighborhood.description}</p>
              <p>
                {neighborhood.name} is part of {neighborhood.city}, California, with a population of approximately{' '}
                {neighborhood.population.toLocaleString()} residents. Local businesses here compete 
                for customers both online and offline, making digital marketing essential for growth.
              </p>

              <h2>Why {service.name} Matters in {neighborhood.name}</h2>
              <p>
                {neighborhood.name} businesses need to be visible where customers are searching. 
                Whether residents are looking for services on Google Maps, browsing social media, 
                or researching local options, your business needs to be there — and at the top.
              </p>

              <h3>What You Get With Our {service.name} Services</h3>
              <div className="benefits-grid">
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="benefit-item">{benefit}</div>
                ))}
              </div>

              <h3>Our Process</h3>
              <div className="process-steps">
                {service.process.map((step, i) => (
                  <div key={i} className="process-step">
                    <div className="step-number">{i + 1}</div>
                    <div className="step-content">
                      <h4>{step}</h4>
                      <p>Expert implementation tailored for {neighborhood.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar">
              <div className="sidebar-card">
                <h3>Get {service.name} in {neighborhood.name}</h3>
                <a href="/contact" className="cta-button">Free Consultation →</a>
                <a href="tel:+13105550123" className="cta-button-secondary">
                  Call (310) 555-0123
                </a>
              </div>

              <div className="sidebar-card">
                <h3>Area Stats</h3>
                <ul className="stats-list">
                  <li>
                    <span className="label">Location</span>
                    <span className="value">{neighborhood.city}</span>
                  </li>
                  <li>
                    <span className="label">Population</span>
                    <span className="value">{(neighborhood.population / 1000).toFixed(0)}K</span>
                  </li>
                  <li>
                    <span className="label">Service Type</span>
                    <span className="value">{service.name}</span>
                  </li>
                  <li>
                    <span className="label">Coverage</span>
                    <span className="value">Local</span>
                  </li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Other Services in {neighborhood.name}</h3>
                <ul className="stats-list">
                  {services.filter(s => s.slug !== service.slug).slice(0, 5).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/service/${s.slug}/${neighborhood.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                        {s.name} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Other Areas We Serve</h3>
                <ul className="stats-list">
                  {neighborhoods.filter(n => n.slug !== neighborhood.slug).slice(0, 5).map((n) => (
                    <li key={n.slug}>
                      <Link href={`/service/${service.slug}/${n.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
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

      {/* Industries Section */}
      <section className="section" style={{ background: 'var(--bg-secondary)', paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="container">
          <h2 style={{ marginBottom: '32px' }}>
            Industries in {neighborhood.name} We Serve
          </h2>
          <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))' }}>
            {businessTypes.slice(0, 12).map((type) => (
              <Link 
                key={type.slug} 
                href={`/service/${service.slug}/${neighborhood.slug}/${type.slug}`}
                className="card"
              >
                <h3>{type.name}</h3>
                <p className="text-secondary" style={{ fontSize: '13px', marginTop: '8px' }}>
                  {type.painPoints[0]}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Ready for {service.name} in {neighborhood.name}?</h2>
          <p className="text-secondary" style={{ maxWidth: '600px', margin: '16px auto 32px' }}>
            Get a free consultation and custom strategy for your {neighborhood.name} business. 
            We&apos;ll show you exactly how to dominate local search.
          </p>
          <a href="/contact" className="cta-button">Get Free Consultation →</a>
        </div>
      </section>
    </main>
  )
}