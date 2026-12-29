import { ErrandCategoryId } from '@/constants/errandCategories';

export interface ErrandItem {
  id: string;
  title: string;
  requesterName: string;
  requesterRating: number;
  postedAgo: string;
  reward: number;
  deliverTo: string;
  urgency: string;
  category: Exclude<ErrandCategoryId, 'all'>;
}

export type GigStatus =
  | 'In Progress'
  | 'Completed'
  | 'Cancelled'
  | 'Waiting for Runner';

export interface GigCounterpart {
  name: string;
  rating?: number;
}

export interface ActiveGigItem {
  id: string;
  title: string;
  status: GigStatus;
  deliverTo?: string;
  reward: number;
  neededAt?: string;
  completedAt?: string;
  counterpart?: GigCounterpart;
  cancelledBy?: string;
  cancelledAt?: string;
  canReport?: boolean;
}
