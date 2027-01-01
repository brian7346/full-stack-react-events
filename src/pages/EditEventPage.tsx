import { Alert, Spin, Typography } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { eventsApi } from '../api/events';
import { EventForm, type EventFormData } from '../components/EventForm';
import { toFieldDate, toServerDate } from '../dates';
import { useAction } from '../hooks/useAction';
import { useLoad } from '../hooks/useLoad';

export function EditEventPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { data: event, error: loadError } = useLoad(() => eventsApi.one(id));
  const { run, busy, error } = useAction();

  if (loadError) return <Alert type="error" title={loadError} />;
  // Форма читает начальные значения один раз, поэтому ждём данных.
  if (!event) return <Spin />;

  const save = (data: EventFormData) =>
    run(async () => {
      await eventsApi.edit(event.id, { ...data, startsAt: toServerDate(data.startsAt) });
      navigate(`/events/${id}`);
    });

  return (
    <>
      <Typography.Title>Изменить событие</Typography.Title>
      <EventForm
        event={{ ...event, startsAt: toFieldDate(event.startsAt) }}
        busy={busy}
        onSubmit={save}
      />
      {error && <Alert type="error" title={error} />}
    </>
  );
}
