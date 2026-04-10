import type { Metadata } from 'next'
import { companyInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Contact LADC | Get Your Free Digital Marketing Consultation',
  description: 'Contact Los Angeles Digital Consulting for a free digital marketing consultation. SEO, PPC, web design, and more.',
}

export default function ContactPage() {
  return (
    <main>
      <section className="page-header">
        <div className="container">
          <h1>
            Get a<br/>
            <span>Free Consultation</span>
          </h1>
          <p className="subtitle">
            Ready to dominate your market with strategic digital marketing? 
            Let&apos;s talk about how we can help your business grow.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="detail-grid">
            <div className="content-block">
              <h2>Let&apos;s Start the Conversation</h2>
              <p>
                Whether you&apos;re looking for SEO services, PPC management, web design, or a complete 
                digital marketing strategy, we&apos;re here to help. Fill out the form or contact us directly 
                to get started.
              </p>

              <form style={{ marginTop: '32px' }}>
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Jane Smith"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      color: 'var(--text-primary)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    placeholder="jane@company.com"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      color: 'var(--text-primary)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Business Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Acme Corp"
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      color: 'var(--text-primary)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Service You&apos;re Interested In
                  </label>
                  <select 
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      color: 'var(--text-primary)',
                      fontSize: '16px',
                      outline: 'none',
                    }}
                  >
                    <option value="">Select a service...</option>
                    <option value="seo">SEO</option>
                    <option value="ppc">PPC</option>
                    <option value="social-media-marketing">Social Media Marketing</option>
                    <option value="web-design">Web Design</option>
                    <option value="content-marketing">Content Marketing</option>
                    <option value="email-marketing">Email Marketing</option>
                    <option value="reputation-management">Reputation Management</option>
                    <option value="local-seo">Local SEO</option>
                    <option value="video-marketing">Video Marketing</option>
                    <option value="analytics-reporting">Analytics & Reporting</option>
                    <option value="cro">Conversion Rate Optimization</option>
                    <option value="brand-strategy">Brand Strategy</option>
                  </select>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    Message
                  </label>
                  <textarea 
                    rows={5}
                    placeholder="Tell us about your business and what you're looking for..."
                    style={{
                      width: '100%',
                      padding: '14px 16px',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border)',
                      borderRadius: '6px',
                      color: 'var(--text-primary)',
                      fontSize: '16px',
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                </div>

                <button 
                  type="submit"
                  className="cta-button"
                  style={{ width: '100%' }}
                >
                  Send Message →
                </button>
              </form>
            </div>

            <div className="sidebar">
              <div className="sidebar-card">
                <h3>Contact Information</h3>
                <ul className="stats-list">
                  <li>
                    <span className="label">Phone</span>
                    <a href={`tel:${companyInfo.phone}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace' }}>
                      {companyInfo.phone}
                    </a>
                  </li>
                  <li>
                    <span className="label">Email</span>
                    <a href={`mailto:${companyInfo.email}`} style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace' }}>
                      {companyInfo.email}
                    </a>
                  </li>
                  <li>
                    <span className="label">Address</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                      {companyInfo.address.streetAddress}<br/>
                      {companyInfo.address.addressLocality}, {companyInfo.address.addressRegion} {companyInfo.address.postalCode}
                    </span>
                  </li>
                  <li>
                    <span className="label">Hours</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                      Mon-Fri: 8am-6pm<br/>
                      Sat: 9am-2pm
                    </span>
                  </li>
                </ul>
              </div>

              <div className="sidebar-card">
                <h3>Quick Links</h3>
                <ul className="stats-list">
                  <li>
                    <a href="/service/seo/downtown-los-angeles" style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                      SEO Downtown LA →
                    </a>
                  </li>
                  <li>
                    <a href="/service/web-design/santa-monica" style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                      Web Design Santa Monica →
                    </a>
                  </li>
                  <li>
                    <a href="/service/ppc/beverly-hills" style={{ color: 'var(--accent)', textDecoration: 'none', fontFamily: 'JetBrains Mono, monospace', fontSize: '12px' }}>
                      PPC Beverly Hills →
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}