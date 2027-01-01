import { Card, Flex } from 'antd';
import type { EventItem } from '../api/events';

export function EventList({ events }: { events: EventItem[] }) {
  if (events.length === 0) return <p>Событий пока нет</p>;

  return (
    <Flex vertical gap="middle">
      {events.map((event) => (
        <Card key={event.id} title={event.title}>
          {event.address}
        </Card>
      ))}
    </Flex>
  );
}
