import { Alert, Descriptions, Spin, Typography } from 'antd';
import { useParams } from 'react-router-dom';
import { eventsApi } from '../api/events';
import { JoinButton } from '../components/JoinButton';
import { OwnerActions } from '../components/OwnerActions';
import { formatDate } from '../dates';
import { useLoad } from '../hooks/useLoad';
import { useAuth } from '../stores/auth';

export function EventPage() {
  const { id = '' } = useParams();
  const user = useAuth((state) => state.user);
  const { data: event, error } = useLoad(() => eventsApi.one(id));

  if (error) return <Alert type="error" title={error} />;
  if (!event) return <Spin />;
  const isOwner = event.ownerId === user?.id;

  return (
    <>
      <Typography.Title>{event.title}</Typography.Title>
      <Descriptions
        column={1}
        items={[
          { key: 'when', label: 'Когда', children: formatDate(event.startsAt) },
          { key: 'address', label: 'Адрес', children: event.address },
          { key: 'capacity', label: 'Мест', children: event.capacity },
          { key: 'description', label: 'Описание', children: event.description },
        ]}
      />
      {isOwner ? <OwnerActions eventId={event.id} /> : <JoinButton eventId={event.id} />}
    </>
  );
}
