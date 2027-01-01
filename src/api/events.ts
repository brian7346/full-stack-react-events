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

export type EventInput = Omit<EventItem, 'id' | 'ownerId'>;

export const eventsApi = {
  list: () => request<EventItem[]>('/events'),
  one: (id: string) => request<EventItem>(`/events/${id}`),
  add: (data: EventInput) => request<EventItem>('/events', 'POST', data),
  joined: () => request<EventItem[]>('/me/events'),
  join: (id: number) => request(`/events/${id}/join`, 'POST'),
  leave: (id: number) => request(`/events/${id}/join`, 'DELETE'),
  edit: (id: number, data: EventInput) => request(`/events/${id}`, 'PATCH', data),
  remove: (id: number) => request(`/events/${id}`, 'DELETE'),
};
