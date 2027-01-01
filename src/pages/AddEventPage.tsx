import { Alert, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { eventsApi } from '../api/events';
import { EventForm, type EventFormData } from '../components/EventForm';
import { toServerDate } from '../dates';
import { useAction } from '../hooks/useAction';

export function AddEventPage() {
  const navigate = useNavigate();
  const { run, busy, error } = useAction();

  const save = (data: EventFormData) =>
    run(async () => {
      await eventsApi.add({ ...data, startsAt: toServerDate(data.startsAt) });
      navigate('/');
    });

  return (
    <>
      <Typography.Title>Новое событие</Typography.Title>
      <EventForm busy={busy} onSubmit={save} />
      {error && <Alert type="error" title={error} />}
    </>
  );
}
