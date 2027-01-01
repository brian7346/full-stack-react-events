import { Button, Form, Input, Typography } from 'antd';
import { Link } from 'react-router-dom';

export function LoginPage() {
  const submit = (data: { email: string; password: string }) => console.log(data);

  return (
    <>
      <Typography.Title>Вход</Typography.Title>
      <Form layout="vertical" onFinish={submit}>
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
          rules={[{ required: true, message: 'Введите пароль' }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">
          Войти
        </Button>
      </Form>
      <p>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </>
  );
}
