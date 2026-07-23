import React from 'react';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import UserManagement from './UserManagement';

const App: React.FC = () => (
  <ConfigProvider locale={zhCN}>
    <UserManagement />
  </ConfigProvider>
);

export default App;
