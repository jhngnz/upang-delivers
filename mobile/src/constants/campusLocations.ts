export const CAMPUS_LOCATIONS = [
  'Main Gate',
  'Student Plaza',
  'University Canteen',
  'CMA Building',
  'CITE Building',
  'CAHS Building',
  'CHS / Library',
  'Registrar / Finance',
] as const;

export type CampusLocation = (typeof CAMPUS_LOCATIONS)[number];
