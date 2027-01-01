import { Alert, Spin, Tabs, Typography } from 'antd';
import { eventsApi } from '../api/events';
import { EventList } from '../components/EventList';
import { useLoad } from '../hooks/useLoad';
import { useAuth } from '../stores/auth';

export function MyEventsPage() {
  const user = useAuth((state) => state.user);
  const { data, error } = useLoad(() => Promise.all([eventsApi.list(), eventsApi.joined()]));

  if (error) return <Alert type="error" title={error} />;
  if (!data) return <Spin />;

  const [all, joined] = data;
  const created = all.filter((event) => event.ownerId === user?.id);

  return (
    <>
      <Typography.Title>Мои события</Typography.Title>
      <Tabs
        items={[
          { key: 'created', label: 'Созданные', children: <EventList events={created} /> },
          { key: 'joined', label: 'Участвую', children: <EventList events={joined} /> },
        ]}
      />
    </>
  );
}
