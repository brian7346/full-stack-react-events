import { Typography } from 'antd';
import { Link } from 'react-router-dom';

export function LoginPage() {
  return (
    <>
      <Typography.Title>Вход</Typography.Title>
      <p>
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
    </>
  );
}
