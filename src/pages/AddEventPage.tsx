import { Typography } from 'antd';
import { EventForm } from '../components/EventForm';

export function AddEventPage() {
  return (
    <>
      <Typography.Title>Новое событие</Typography.Title>
      <EventForm busy={false} onSubmit={(data) => console.log(data)} />
    </>
  );
}
