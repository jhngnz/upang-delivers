export const ERRAND_CATEGORIES = [
  { id: 'all', label: 'All Errands' },
  { id: 'food', label: 'Food & Drinks' },
  { id: 'printing', label: 'Printing' },
  { id: 'queuing', label: 'Queuing' },
  { id: 'documents', label: 'Documents' },
] as const;

export type ErrandCategoryId = (typeof ERRAND_CATEGORIES)[number]['id'];
