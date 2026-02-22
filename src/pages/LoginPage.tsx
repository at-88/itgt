import { Form, Input, Button, Checkbox, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useLoginMutation } from '../api/authApi';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();

  const onFinish = async (values: any) => {
    try {
      const user = await login({
        username: values.email,
        password: values.password,
      }).unwrap();

      const storage = values.remember ? localStorage : sessionStorage;
      storage.setItem('token', user.token);

      message.success('Вход выполнен успешно!');
      navigate('/products');
    } catch (err: any) {
        message.error(err.data?.message || 'Ошибка авторизации. Проверьте данные.');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f2f5' }}>
      <Card style={{ width: 350, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Title level={3}>Вход</Title>
        </div>

        <Form
          name="login_form"
          layout="vertical"
          initialValues={{ remember: false }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Введите вашу почту/логин!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Почта / Логин (emilys)" size="large" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Введите пароль!' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Пароль (emilyspass)" size="large" />
          </Form.Item>

          <Form.Item name="remember" valuePropName="checked">
            <Checkbox>Запомнить меня</Checkbox>
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" size="large" block loading={isLoading}>
              Войти
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Text type="secondary">Нет аккаунта? </Text>
            <a href="/register">Создать аккаунт</a>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
