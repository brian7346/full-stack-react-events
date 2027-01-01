import { request } from './request';

export interface EventItem {
  id: number;
  title: string;
  description: string;
  address: string;
  startsAt: string;
  capacity: number;
  ownerId: number;
}

export const eventsApi = {
  list: () => request<EventItem[]>('/events'),
};
