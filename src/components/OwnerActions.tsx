import { Alert, Button, Popconfirm, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import { eventsApi } from '../api/events';
import { useAction } from '../hooks/useAction';

/** Кнопки, которые видит только хозяин события. */
export function OwnerActions({ eventId }: { eventId: number }) {
  const navigate = useNavigate();
  const { run, busy, error } = useAction();

  const remove = () =>
    run(async () => {
      await eventsApi.remove(eventId);
      navigate('/');
    });

  return (
    <>
      <Space>
        <Button onClick={() => navigate(`/events/${eventId}/edit`)}>Изменить</Button>
        <Popconfirm
          title="Удалить событие? Вернуть его не получится."
          okText="Да, удалить"
          cancelText="Отмена"
          onConfirm={remove}
        >
          <Button danger loading={busy}>
            Удалить
          </Button>
        </Popconfirm>
      </Space>
      {error && <Alert type="error" title={error} />}
    </>
  );
}
