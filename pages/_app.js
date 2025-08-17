import { Layout } from 'antd';
import 'antd/dist/reset.css';

const { Header, Content, Footer } = Layout;

export default function MyApp({ Component, pageProps }) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ color: 'white', fontSize: 18 }}>
        Care Worker Clock-In App
      </Header>
      <Content style={{ padding: '16px' }}>
        <Component {...pageProps} />
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        ©2025 Care Clock App
      </Footer>
    </Layout>
  );
}
