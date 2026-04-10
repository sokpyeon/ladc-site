import Link from 'next/link'

export default function NotFound() {
  return (
    <main>
      <section className="page-header" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="font-mono text-accent" style={{ fontSize: '80px', fontWeight: '700', marginBottom: '24px' }}>
            404
          </div>
          <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>
            Page Not Found
          </h1>
          <p className="text-secondary" style={{ fontSize: '18px', marginBottom: '32px', maxWidth: '500px', margin: '0 auto 32px' }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="cta-button">
              Go Home →
            </Link>
            <Link href="/contact" className="cta-button-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}