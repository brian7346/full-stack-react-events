import { Button, Form, Input, InputNumber } from 'antd';

export interface EventFormData {
  title: string;
  description: string;
  address: string;
  startsAt: string;
  capacity: number;
}

interface Props {
  event?: EventFormData;
  busy: boolean;
  onSubmit: (data: EventFormData) => void;
}

/** Собирает данные события. Что с ними делать, решает страница. */
export function EventForm({ event, busy, onSubmit }: Props) {
  return (
    <Form layout="vertical" initialValues={event} onFinish={onSubmit}>
      <Form.Item
        name="title"
        label="Название"
        rules={[{ required: true, message: 'Введите название' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="description"
        label="Описание"
        rules={[{ required: true, message: 'Добавьте описание' }]}
      >
        <Input.TextArea />
      </Form.Item>
      <Form.Item
        name="address"
        label="Адрес"
        rules={[{ required: true, message: 'Укажите адрес' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="startsAt"
        label="Когда"
        rules={[{ required: true, message: 'Укажите дату и время' }]}
      >
        <Input type="datetime-local" />
      </Form.Item>
      <Form.Item
        name="capacity"
        label="Сколько мест"
        rules={[{ required: true, message: 'Укажите, сколько мест' }]}
      >
        <InputNumber min={1} />
      </Form.Item>
      <Button type="primary" htmlType="submit" loading={busy}>
        Сохранить
      </Button>
    </Form>
  );
}
