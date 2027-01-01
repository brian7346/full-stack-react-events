import { Card, Flex } from 'antd';
import type { EventItem } from '../api/events';
import { formatDate } from '../dates';

export function EventList({ events }: { events: EventItem[] }) {
  if (events.length === 0) return <p>Событий пока нет</p>;

  return (
    <Flex vertical gap="middle">
      {events.map((event) => (
        <Card key={event.id} title={event.title}>
          {formatDate(event.startsAt)}, {event.address}
        </Card>
      ))}
    </Flex>
  );
}
