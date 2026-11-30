import type { Metadata } from 'next'
import Link from 'next/link'
import LegalShell from '@/components/LegalShell'
import { legal } from '@/lib/legal'

export const metadata: Metadata = {
  title:       'Politique de confidentialité — ALPSEREN',
  description: 'Comment ALPSEREN traite les données transmises par le formulaire de contact.',
}

export default function ConfidentialitePage() {
  return (
    <LegalShell title="Politique de confidentialité" updated={legal.updated}>
      <p>
        Vous confiez à {legal.brand}{' '}des informations sur vous et sur votre propriété. Cette page
        décrit ce que nous en faisons, conformément à la loi fédérale sur la protection des données
        (nLPD) et, lorsqu&apos;il s&apos;applique, au règlement européen (RGPD).
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <strong>{legal.brand}</strong>, activité exploitée par {legal.operator}
        {legal.postalAddress ? `, ${legal.postalAddress}` : ''}, {legal.city}.
        <br />
        Pour toute question relative à vos données :{' '}
        <a href={`mailto:${legal.email}`}>{legal.email}</a>
      </p>

      <h2>Données collectées</h2>
      <p>Lorsque vous utilisez le formulaire de contact :</p>
      <ul>
        <li>civilité, prénom et nom</li>
        <li>adresse email et numéro de téléphone</li>
        <li>adresse de la propriété, si vous la renseignez</li>
        <li>type de client, service demandé et délai souhaité</li>
        <li>le contenu de votre message</li>
        <li>votre consentement, avec sa date</li>
      </ul>
      <p>
        Lorsque vous consultez le site, l&apos;hébergeur enregistre des journaux techniques
        (adresse IP, date, page demandée, type de navigateur) nécessaires à son fonctionnement et à
        sa sécurité. Le site n&apos;utilise ni cookie publicitaire, ni outil de mesure d&apos;audience.
      </p>

      <h2>Finalités</h2>
      <p>
        Vos données servent uniquement à répondre à votre demande, à préparer une proposition et,
        si nous travaillons ensemble, à coordonner les prestations convenues. Elles ne sont jamais
        vendues, louées ni utilisées à des fins publicitaires.
      </p>
      <p>
        Le traitement repose sur votre consentement, donné en cochant la case du formulaire, et sur
        les mesures précontractuelles que vous sollicitez.
      </p>

      <h2>Destinataires et sous-traitants</h2>
      <p>
        Vos données ne sont lues que par {legal.operator}. Deux prestataires techniques les
        traitent pour notre compte :
      </p>
      <ul>
        <li>
          <strong>{legal.host.name}</strong> — hébergement du site ({legal.host.address})
        </li>
        <li>
          <strong>{legal.mailer.name}</strong> — acheminement du message du formulaire vers notre
          boîte de réception ({legal.mailer.country})
        </li>
      </ul>
      <p>
        Ces prestataires étant établis aux États-Unis, la communication de données à l&apos;étranger
        s&apos;appuie sur des garanties appropriées, notamment des clauses contractuelles types
        reconnues par le Préposé fédéral à la protection des données et à la transparence (PFPDT).
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les demandes reçues sont conservées le temps nécessaire à leur traitement, puis au plus{' '}
        {legal.retention}, sauf obligation légale de conservation plus longue liée à un mandat.
      </p>

      <h2>Vos droits</h2>
      <p>Vous pouvez à tout moment, sans frais :</p>
      <ul>
        <li>savoir quelles données nous détenons sur vous</li>
        <li>les faire corriger ou supprimer</li>
        <li>retirer votre consentement ou vous opposer au traitement</li>
        <li>en obtenir une copie dans un format courant</li>
      </ul>
      <p>
        Écrivez à <a href={`mailto:${legal.email}`}>{legal.email}</a>. Nous répondons dans un délai
        de 30 jours. Vous pouvez également saisir le{' '}
        <a href="https://www.edoeb.admin.ch" rel="noopener noreferrer" target="_blank">PFPDT</a>.
      </p>

      <h2>Sécurité</h2>
      <p>
        Les échanges avec le site sont chiffrés (HTTPS). L&apos;accès à la boîte de réception est
        protégé et réservé au responsable du traitement.
      </p>

      <h2>Modifications</h2>
      <p>
        Cette politique peut évoluer avec nos services. La date de dernière mise à jour figure en
        haut de page. Voir aussi les <Link href="/mentions-legales">mentions légales</Link>.
      </p>
    </LegalShell>
  )
}
