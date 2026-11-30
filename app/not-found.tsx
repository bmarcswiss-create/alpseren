import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/components/LegalShell'
import { legal } from '@/lib/legal'

export const metadata: Metadata = {
  title: 'Page introuvable — ALPSEREN',
}

export default function NotFound() {
  return (
    <LegalShell title="Cette page n’existe pas.">
      <p>
        L&apos;adresse a peut-être changé, ou le lien que vous avez suivi est incomplet.
      </p>
      <p lang="en">
        This page does not exist. The address may have changed.
      </p>
      <p style={{ marginTop: '2.5rem' }}>
        <Link href="/">Retour à l&apos;accueil</Link>
        <span aria-hidden="true" style={{ margin: '0 1rem', color: 'var(--cream-38)' }}>·</span>
        <a href={`mailto:${legal.email}`}>{legal.email}</a>
      </p>
    </LegalShell>
  )
}
