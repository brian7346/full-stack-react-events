import { Button, Layout, Space } from 'antd';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../stores/auth';

export function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <Layout>
      <Layout.Header className="header">
        <Link to="/">События</Link>
        {user ? (
          <Space>
            <Link to="/my">Мои события</Link>
            {user.name}
            <Button onClick={logout}>Выйти</Button>
          </Space>
        ) : (
          <Link to="/login">Войти</Link>
        )}
      </Layout.Header>
      <Layout.Content className="page">
        <Outlet />
      </Layout.Content>
    </Layout>
  );
}
