import { Alert, Button, Form, Input, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import type { LoginInput } from '../api/auth';
import { useAction } from '../hooks/useAction';
import { useAuth } from '../stores/auth';

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuth((state) => state.login);
  const { run, busy, error } = useAction();

  const submit = (data: LoginInput) =>
    run(async () => {
      await login(data);
      navigate('/');
    });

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
        <Button type="primary" htmlType="submit" loading={busy}>
          Войти
        </Button>
      </Form>
      {error && <Alert type="error" title={error} />}
      <p>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </>
  );
}
