import { Layout } from 'antd';
import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../stores/auth';

export function AppLayout() {
  const user = useAuth((state) => state.user);

  return (
    <Layout>
      <Layout.Header className="header">
        <Link to="/">События</Link>
        {user ? <span>{user.name}</span> : <Link to="/login">Войти</Link>}
      </Layout.Header>
      <Layout.Content className="page">
        <Outlet />
      </Layout.Content>
    </Layout>
  );
}
