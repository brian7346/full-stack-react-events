import { Typography } from 'antd';
import { Link } from 'react-router-dom';

export function RegisterPage() {
  return (
    <>
      <Typography.Title>Регистрация</Typography.Title>
      <p>
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </>
  );
}
