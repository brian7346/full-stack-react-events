import { Button, Form, Input, Typography } from 'antd';
import { Link } from 'react-router-dom';

export function RegisterPage() {
  const submit = (data: { name: string; email: string; password: string }) => console.log(data);

  return (
    <>
      <Typography.Title>Регистрация</Typography.Title>
      <Form layout="vertical" onFinish={submit}>
        <Form.Item
          name="name"
          label="Имя"
          rules={[{ required: true, min: 2, message: 'Имя — от 2 символов' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="email"
          label="Почта"
          rules={[{ required: true, type: 'email', message: 'Введите почту' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Пароль"
          rules={[{ required: true, min: 8, message: 'Пароль — от 8 символов' }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Создать аккаунт
        </Button>
      </Form>
      <p>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </>
  );
}
