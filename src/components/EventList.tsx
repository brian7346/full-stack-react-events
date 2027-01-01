import { Card, Flex } from 'antd';
import { Link } from 'react-router-dom';
import type { EventItem } from '../api/events';
import { formatDate } from '../dates';

export function EventList({ events }: { events: EventItem[] }) {
  if (events.length === 0) return <p>Событий пока нет</p>;

  return (
    <Flex vertical gap="middle">
      {events.map((event) => (
        <Card key={event.id} title={<Link to={`/events/${event.id}`}>{event.title}</Link>}>
          {formatDate(event.startsAt)}, {event.address}
        </Card>
      ))}
    </Flex>
  );
}
