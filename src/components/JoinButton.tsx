import { Alert, Button, Spin } from 'antd';
import { eventsApi } from '../api/events';
import { useAction } from '../hooks/useAction';
import { useLoad } from '../hooks/useLoad';

export function JoinButton({ eventId }: { eventId: number }) {
  const { data: joined, error: loadError, reload } = useLoad(eventsApi.joined);
  const { run, busy, error } = useAction();

  if (loadError) return <Alert type="error" title={loadError} />;
  if (!joined) return <Spin />;
  const isJoined = joined.some((event) => event.id === eventId);

  const toggle = () =>
    run(async () => {
      await (isJoined ? eventsApi.leave(eventId) : eventsApi.join(eventId));
      await reload();
    });

  return (
    <>
      <Button type={isJoined ? 'default' : 'primary'} loading={busy} onClick={toggle}>
        {isJoined ? 'Не пойду' : 'Участвовать'}
      </Button>
      {error && <Alert type="error" title={error} />}
    </>
  );
}
