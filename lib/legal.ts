// Faits juridiques affichés sur /confidentialite et /mentions-legales.
// Source unique : modifier ici, les deux pages suivent.

export const legal = {
  brand:        'ALPSEREN',
  // Activité pas encore constituée en société. Choix délibéré : aucun nom de famille
  // ni adresse personnelle publiés ; le contact passe par l'email.
  operator:     'Benjamin',
  // Laissée vide, elle n'est pas affichée.
  postalAddress: '',
  city:         'Genève, Suisse',
  email:        'contact@alpseren.ch',
  // Durée de conservation des demandes reçues par le formulaire.
  retention:    '24 mois après notre dernier échange',
  updated:      '30 novembre 2026',
  host: {
    name:    'Vercel Inc.',
    address: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
    url:     'https://vercel.com',
  },
  mailer: {
    name:    'Resend, Inc.',
    country: 'États-Unis',
    url:     'https://resend.com',
  },
} as const
