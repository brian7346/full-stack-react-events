import { Spin } from 'antd';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../stores/auth';

/** Пускает только вошедших. Настоящая защита — на сервере, здесь удобство. */
export function Private() {
  const { user, ready } = useAuth();
  if (!ready) return <Spin />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
