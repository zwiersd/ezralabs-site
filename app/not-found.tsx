import Link from 'next/link'
import { Triangle } from '@/components/primitives/Triangle'

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 24px',
        textAlign: 'center',
        color: 'var(--text-4)',
      }}
    >
      <Triangle size="120px" variant="mono" className="mb-12" />
      <h1
        className="t-large"
        style={{ color: 'var(--text)', marginTop: 32, maxWidth: 640 }}
      >
        Not found.
      </h1>
      <p
        className="t-medium"
        style={{ marginTop: 24, color: 'var(--text-2)', maxWidth: 480 }}
      >
        That page is not part of the machine.
      </p>
      <Link
        href="/"
        className="mono"
        style={{
          marginTop: 48,
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--emerald)',
        }}
      >
        Return home
      </Link>
    </main>
  )
}
