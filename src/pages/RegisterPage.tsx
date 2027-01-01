import { Alert, Button, Form, Input, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import type { RegisterInput } from '../api/auth';
import { useAction } from '../hooks/useAction';
import { useAuth } from '../stores/auth';

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useAuth((state) => state.register);
  const { run, busy, error } = useAction();

  const submit = (data: RegisterInput) =>
    run(async () => {
      await register(data);
      navigate('/');
    });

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
        <Button type="primary" htmlType="submit" loading={busy}>
          Создать аккаунт
        </Button>
      </Form>
      {error && <Alert type="error" title={error} />}
      <p>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </>
  );
}
