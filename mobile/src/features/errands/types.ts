import { ErrandCategoryId } from '@/constants/errandCategories';

export interface ErrandItem {
  id: string;
  title: string;
  requesterName: string;
  requesterRating: number;
  reward: number;
  deliverTo: string;
  urgency: string;
  category: Exclude<ErrandCategoryId, 'all'>;
}

export interface ActiveGigItem {
  id: string;
  title: string;
  status: 'In Progress' | 'Completed';
  deliverTo: string;
  postedAgo: string;
  reward: number;
}
