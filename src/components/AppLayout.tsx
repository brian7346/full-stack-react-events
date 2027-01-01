import { Layout } from 'antd';
import { Link, Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <Layout>
      <Layout.Header className="header">
        <Link to="/">События</Link>
        <Link to="/login">Войти</Link>
      </Layout.Header>
      <Layout.Content className="page">
        <Outlet />
      </Layout.Content>
    </Layout>
  );
}
