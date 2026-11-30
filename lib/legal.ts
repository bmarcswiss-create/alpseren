// Faits juridiques affichés sur /confidentialite et /mentions-legales.
// Source unique : modifier ici, les deux pages suivent.

export const legal = {
  brand:        'ALPSEREN',
  // Activité pas encore constituée en société : exploitée par une personne physique.
  // À compléter : nom de famille du responsable (exigé par la nLPD, art. 19).
  operator:     'Benjamin',
  // À compléter : adresse postale. Laissée vide, elle n'est pas affichée.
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
