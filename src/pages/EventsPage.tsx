import { Alert, Spin, Typography } from 'antd';
import { eventsApi } from '../api/events';
import { EventList } from '../components/EventList';
import { useLoad } from '../hooks/useLoad';

export function EventsPage() {
  const { data, error } = useLoad(eventsApi.list);

  if (error) return <Alert type="error" title={error} />;
  if (!data) return <Spin />;

  return (
    <>
      <Typography.Title>Все события</Typography.Title>
      <EventList events={data} />
    </>
  );
}
