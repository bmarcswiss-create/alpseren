import Link from 'next/link'
import { legal } from '@/lib/legal'

interface Props {
  title:    string
  updated?: string
  children: React.ReactNode
}

// Gabarit commun des pages de texte (confidentialité, mentions légales, 404).
export default function LegalShell({ title, updated, children }: Props) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link href="/" className="legal-logotype" aria-label="ALPSEREN — retour à l'accueil">
          ALPSEREN
        </Link>
      </header>

      <main className="legal-main">
        <h1 className="legal-title">{title}</h1>
        {updated && <p className="legal-updated">Dernière mise à jour : {updated}</p>}
        <div className="legal-rule" />
        <div className="legal-body">{children}</div>
      </main>

      <footer className="legal-footer">
        <nav aria-label="Pages légales" className="legal-footer-nav">
          <Link href="/" className="legal-link">Retour au site</Link>
          <Link href="/mentions-legales" className="legal-link">Mentions légales</Link>
          <Link href="/confidentialite" className="legal-link">Confidentialité</Link>
        </nav>
        <p className="legal-footer-meta">
          © 2026 {legal.brand} · {legal.city}
        </p>
      </footer>
    </div>
  )
}
