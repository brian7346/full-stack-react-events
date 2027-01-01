import { Alert, Button, Spin, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { eventsApi } from '../api/events';
import { EventList } from '../components/EventList';
import { useLoad } from '../hooks/useLoad';

export function EventsPage() {
  const navigate = useNavigate();
  const { data, error } = useLoad(eventsApi.list);

  if (error) return <Alert type="error" title={error} />;
  if (!data) return <Spin />;

  return (
    <>
      <Typography.Title>Все события</Typography.Title>
      <Button type="primary" onClick={() => navigate('/events/new')}>
        Создать
      </Button>
      <EventList events={data} />
    </>
  );
}
