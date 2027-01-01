import { Button, Form, Input, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { authApi, type LoginInput } from '../api/auth';

export function LoginPage() {
  const navigate = useNavigate();

  const submit = async (data: LoginInput) => {
    await authApi.login(data);
    navigate('/');
  };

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
