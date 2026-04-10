import type { Metadata } from 'next'
import './globals.css'
import { companyInfo } from '@/lib/data'

export const metadata: Metadata = {
  title: {
    default: 'Los Angeles Digital Consulting | LADC - Digital Marketing Agency',
    template: '%s | LADC Los Angeles'
  },
  description: companyInfo.description,
  keywords: ['digital marketing', 'Los Angeles', 'SEO', 'PPC', 'web design', 'social media marketing'],
  authors: [{ name: companyInfo.name }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: companyInfo.url,
    siteName: companyInfo.name,
    title: 'Los Angeles Digital Consulting | LADC',
    description: companyInfo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": companyInfo.name,
              "alternateName": companyInfo.alternateName,
              "url": companyInfo.url,
              "telephone": companyInfo.phone,
              "email": companyInfo.email,
              "address": {
                "@type": "PostalAddress",
                "streetAddress": companyInfo.address.streetAddress,
                "addressLocality": companyInfo.address.addressLocality,
                "addressRegion": companyInfo.address.addressRegion,
                "postalCode": companyInfo.address.postalCode,
                "addressCountry": companyInfo.addressCountry
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": companyInfo.geo.latitude,
                "longitude": companyInfo.geo.longitude
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "08:00",
                  "closes": "18:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "09:00",
                  "closes": "14:00"
                }
              ],
              "priceRange": companyInfo.priceRange,
              "areaServed": companyInfo.areaServed
            })
          }}
        />
      </head>
      <body>
        <header className="terminal-header">
          <div className="terminal-dots">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
          </div>
          <span className="terminal-title">LADC — Los Angeles Digital Consulting</span>
          <div className="terminal-status">
            <span>ONLINE</span>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <h3>{companyInfo.name}</h3>
                <p>{companyInfo.description}</p>
              </div>
              <div className="footer-col">
                <h4>Services</h4>
                <ul>
                  <li><a href="/service/seo">SEO</a></li>
                  <li><a href="/service/ppc">PPC</a></li>
                  <li><a href="/service/social-media-marketing">Social Media</a></li>
                  <li><a href="/service/web-design">Web Design</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Locations</h4>
                <ul>
                  <li><a href="/service/seo/downtown-los-angeles">Downtown LA</a></li>
                  <li><a href="/service/seo/santa-monica">Santa Monica</a></li>
                  <li><a href="/service/seo/beverly-hills">Beverly Hills</a></li>
                  <li><a href="/service/seo/hollywood">Hollywood</a></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Contact</h4>
                <ul>
                  <li><a href={`tel:${companyInfo.phone}`}>{companyInfo.phone}</a></li>
                  <li><a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a></li>
                  <li><a href="/about">About Us</a></li>
                  <li><a href="/contact">Get Started</a></li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</span>
              <span className="font-mono">v1.0.0 // Los Angeles, CA</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}