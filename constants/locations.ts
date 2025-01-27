export const DESTINATIONS = [
  'Kayes',
  'Koulikoro',
  'Sikasso',
  'Ségou',
  'Mopti',
  'Tombouctou',
  'Gao',
  'Kidal',
  'Taoudénit',
  'Ménaka',
  'Bougouni',
  'Dioïla',
  'Nioro',
  'Koutiala',
  'Kita',
  'Nara',
  'Bandiagara',
  'San',
  'Douentza',
  'Bamako'
];

export const LOCATIONS = [
  {
    id: 'bamako',
    name: 'Bamako',
    region: 'District de Bamako',
  },
  {
    id: 'kayes',
    name: 'Kayes',
    region: 'Région de Kayes',
  },
  {
    id: 'koulikoro',
    name: 'Koulikoro',
    region: 'Région de Koulikoro',
  },
  {
    id: 'sikasso',
    name: 'Sikasso',
    region: 'Région de Sikasso',
  },
  {
    id: 'segou',
    name: 'Ségou',
    region: 'Région de Ségou',
  },
  {
    id: 'mopti',
    name: 'Mopti',
    region: 'Région de Mopti',
  },
  {
    id: 'tombouctou',
    name: 'Tombouctou',
    region: 'Région de Tombouctou',
  },
  {
    id: 'gao',
    name: 'Gao',
    region: 'Région de Gao',
  },
  {
    id: 'kidal',
    name: 'Kidal',
    region: 'Région de Kidal',
  },
] as const;

export type LocationId = typeof LOCATIONS[number]['id'];
export type Location = typeof LOCATIONS[number];

export const TRANSPORT_COMPANIES = [
  {
    id: 'smts',
    name: 'SMTS – SOCIETE MALIENNE DE TRANSPORTS ET SERVICES',
    shortName: 'SMTS',
    logo: 'https://example.com/smts-logo.png',
  },
  {
    id: 'ecm',
    name: 'ECM MULTISERVICE',
    shortName: 'ECM',
    logo: 'https://example.com/ecm-logo.png',
  },
  {
    id: 'express-bus',
    name: 'EXPRESS BUS SARL',
    shortName: 'Express Bus',
    logo: 'https://example.com/express-bus-logo.png',
  },
  {
    id: 'somatrie',
    name: 'SOMATRIE – STE MALIENNE DE TRANSPORTS INTER ETATS',
    shortName: 'SOMATRIE',
    logo: 'https://example.com/somatrie-logo.png',
  },
  {
    id: 'binke',
    name: 'BINKE TRANSPORTS',
    shortName: 'Binke',
    logo: 'https://example.com/binke-logo.png',
  },
  {
    id: 'bittar',
    name: 'BITTAR TRANSPORT',
    shortName: 'Bittar',
    logo: 'https://example.com/bittar-logo.png',
  },
  {
    id: 'foutanke',
    name: 'ETABLISSEMENT FOUTANKE',
    shortName: 'Foutanke',
    logo: 'https://example.com/foutanke-logo.png',
  },
  {
    id: 'coulibaly',
    name: 'SOCIETE COULIBALY ET FRERES',
    shortName: 'Coulibaly',
    logo: 'https://example.com/coulibaly-logo.png',
  },
  {
    id: 'ctr',
    name: 'COOPERATIVE TRANSPORT ROUTIERS',
    shortName: 'CTR',
    logo: 'https://example.com/ctr-logo.png',
  },
  {
    id: 'simaga',
    name: 'GROUPE SIMAGA',
    shortName: 'Simaga',
    logo: 'https://example.com/simaga-logo.png',
  },
  {
    id: 'sad-oil',
    name: 'SAD OIL DISTRIBUTION',
    shortName: 'SAD Oil',
    logo: 'https://example.com/sad-oil-logo.png',
  },
  {
    id: 'sogetra',
    name: 'SOGETRA – SOCIETE GENERALE DE TRANSIT',
    shortName: 'SOGETRA',
    logo: 'https://example.com/sogetra-logo.png',
  },
  {
    id: 'sdv',
    name: 'SDV MALI',
    shortName: 'SDV',
    logo: 'https://example.com/sdv-logo.png',
  },
  {
    id: 'maersk',
    name: 'MAERSK MALI SA',
    shortName: 'Maersk',
    logo: 'https://example.com/maersk-logo.png',
  },
  {
    id: 'somatra',
    name: 'SOMATRA – SOCIETE MALIENNE DE TRANSPORTS',
    shortName: 'SOMATRA',
    logo: 'https://example.com/somatra-logo.png',
  },
  {
    id: 'balanzan',
    name: 'BALANZAN TRANSPORTS',
    shortName: 'Balanzan',
    logo: 'https://example.com/balanzan-logo.png',
  },
  {
    id: 'diarra',
    name: 'Diarra trans',
    shortName: 'Diarra',
    logo: 'https://example.com/diarra-logo.png',
  },
  {
    id: 'mande',
    name: 'Mandé trans',
    shortName: 'Mandé',
    logo: 'https://example.com/mande-logo.png',
  }
];
