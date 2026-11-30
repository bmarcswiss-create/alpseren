import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/components/LegalShell'
import { legal } from '@/lib/legal'

export const metadata: Metadata = {
  title:       'Mentions légales — ALPSEREN',
  description: 'Éditeur, hébergement et conditions d’utilisation du site ALPSEREN.',
}

export default function MentionsLegalesPage() {
  return (
    <LegalShell title="Mentions légales" updated={legal.updated}>
      <h2>Éditeur du site</h2>
      <p>
        <strong>{legal.brand}</strong>
        <br />
        Activité exploitée par {legal.operator}, en cours de constitution
        {legal.postalAddress ? (
          <>
            <br />
            {legal.postalAddress}
          </>
        ) : null}
        <br />
        {legal.city}
        <br />
        <a href={`mailto:${legal.email}`}>{legal.email}</a>
      </p>

      <h2>Hébergement</h2>
      <p>
        {legal.host.name}
        <br />
        {legal.host.address}
        <br />
        <a href={legal.host.url} rel="noopener noreferrer" target="_blank">vercel.com</a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, le logo, les marques et les visuels de ce site appartiennent à {legal.brand}.
        Toute reproduction, même partielle, demande notre accord écrit préalable.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Les informations publiées décrivent nos services de manière générale et ne constituent pas
        une offre ferme. Le contenu de chaque prestation est défini avec vous avant tout engagement.
        Nous ne répondons pas du contenu des sites externes vers lesquels ce site renvoie.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des informations transmises par le formulaire est décrit dans la{' '}
        <Link href="/confidentialite">politique de confidentialité</Link>.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Le présent site est soumis au droit suisse. Le for est à Genève.
      </p>
    </LegalShell>
  )
}
