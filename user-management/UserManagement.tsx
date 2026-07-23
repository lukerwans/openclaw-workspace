import React, { useState, useMemo } from 'react';
import {
  Table,
  Button,
  Input,
  Select,
  Space,
  Modal,
  Form,
  message,
  Tag,
  Card,
  Row,
  Col,
  Popconfirm,
  Typography,
} from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { TablePaginationConfig } from 'antd/es/table';

const { Title } = Typography;
const { Option } = Select;

// ---- Types ----
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
  createdAt: string;
}

interface UserFormValues {
  name: string;
  email: string;
  role: User['role'];
  status: User['status'];
}

// ---- Mock Data ----
const initialUsers: User[] = [
  { id: '1', name: '张三', email: 'zhangsan@example.com', role: 'admin', status: 'active', createdAt: '2025-01-15' },
  { id: '2', name: '李四', email: 'lisi@example.com', role: 'editor', status: 'active', createdAt: '2025-03-22' },
  { id: '3', name: '王五', email: 'wangwu@example.com', role: 'viewer', status: 'inactive', createdAt: '2025-05-10' },
  { id: '4', name: '赵六', email: 'zhaoliu@example.com', role: 'editor', status: 'active', createdAt: '2025-06-01' },
  { id: '5', name: '孙七', email: 'sunqi@example.com', role: 'viewer', status: 'active', createdAt: '2025-07-18' },
  { id: '6', name: '周八', email: 'zhouba@example.com', role: 'admin', status: 'inactive', createdAt: '2025-02-08' },
  { id: '7', name: '吴九', email: 'wujiu@example.com', role: 'viewer', status: 'active', createdAt: '2025-08-12' },
  { id: '8', name: '郑十', email: 'zhengshi@example.com', role: 'editor', status: 'active', createdAt: '2025-04-25' },
];

// ---- Role & Status helpers ----
const roleLabel: Record<User['role'], string> = {
  admin: '管理员',
  editor: '编辑者',
  viewer: '查看者',
};

const roleColor: Record<User['role'], string> = {
  admin: 'red',
  editor: 'blue',
  viewer: 'default',
};

const statusLabel: Record<User['status'], string> = {
  active: '启用',
  inactive: '停用',
};

// ---- Component ----
const UserManagement: React.FC = () => {
  // ---- State ----
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchText, setSearchText] = useState('');
  const [roleFilter, setRoleFilter] = useState<string | undefined>(undefined);
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form] = Form.useForm<UserFormValues>();

  // ---- Filtered Data ----
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        !searchText ||
        u.name.toLowerCase().includes(searchText.toLowerCase()) ||
        u.email.toLowerCase().includes(searchText.toLowerCase());

      const matchRole = !roleFilter || u.role === roleFilter;
      const matchStatus = !statusFilter || u.status === statusFilter;

      return matchSearch && matchRole && matchStatus;
    });
  }, [users, searchText, roleFilter, statusFilter]);

  // ---- Handlers ----
  const openCreateModal = () => {
    setEditingUser(null);
    form.resetFields();
    setModalVisible(true);
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setModalVisible(true);
  };

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    message.success('用户已删除');
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      if (editingUser) {
        // Edit existing
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingUser.id ? { ...u, ...values } : u,
          ),
        );
        message.success('用户信息已更新');
      } else {
        // Create new
        const newUser: User = {
          id: String(Date.now()),
          ...values,
          createdAt: new Date().toISOString().slice(0, 10),
        };
        setUsers((prev) => [newUser, ...prev]);
        message.success('新用户已创建');
      }

      setModalVisible(false);
      form.resetFields();
    } catch {
      // validation failed, do nothing
    }
  };

  // ---- Table Columns ----
  const columns: ColumnsType<User> = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => (
        <Space>
          <UserOutlined />
          <span>{text}</span>
        </Space>
      ),
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: User['role']) => (
        <Tag color={roleColor[role]}>{roleLabel[role]}</Tag>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: User['status']) => (
        <Tag color={status === 'active' ? 'green' : 'default'}>
          {statusLabel[status]}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      width: 160,
      render: (_: unknown, record: User) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => openEditModal(record)}
          >
            编辑
          </Button>
          <Popconfirm
            title="确认删除"
            description={`确定要删除用户「${record.name}」吗？`}
            onConfirm={() => handleDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // ---- Pagination ----
  const pagination: TablePaginationConfig = {
    pageSize: 5,
    showSizeChanger: true,
    pageSizeOptions: ['5', '10', '20'],
    showTotal: (total: number) => `共 ${total} 条`,
  };

  // ---- Render ----
  return (
    <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
      {/* Header */}
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>
            <UserOutlined /> 用户管理
          </Title>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
            新增用户
          </Button>
        </Col>
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: 16 }} bodyStyle={{ paddingBottom: 0 }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={8}>
            <Input
              placeholder="搜索姓名或邮箱"
              prefix={<SearchOutlined />}
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="角色筛选"
              allowClear
              style={{ width: '100%' }}
              value={roleFilter}
              onChange={(val) => setRoleFilter(val)}
            >
              <Option value="admin">管理员</Option>
              <Option value="editor">编辑者</Option>
              <Option value="viewer">查看者</Option>
            </Select>
          </Col>
          <Col xs={12} sm={6} md={4}>
            <Select
              placeholder="状态筛选"
              allowClear
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={(val) => setStatusFilter(val)}
            >
              <Option value="active">启用</Option>
              <Option value="inactive">停用</Option>
            </Select>
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card>
        <Table<User>
          rowKey="id"
          columns={columns}
          dataSource={filteredUsers}
          pagination={pagination}
        />
      </Card>

      {/* Create / Edit Modal */}
      <Modal
        title={
          <Space>
            {editingUser ? <EditOutlined /> : <PlusOutlined />}
            {editingUser ? '编辑用户' : '新增用户'}
          </Space>
        }
        open={modalVisible}
        onOk={handleSubmit}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
        }}
        okText={editingUser ? '保存' : '创建'}
        cancelText="取消"
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          style={{ marginTop: 16 }}
          initialValues={{ role: 'viewer', status: 'active' }}
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>

          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '邮箱格式不正确' },
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>

          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select>
              <Option value="admin">管理员</Option>
              <Option value="editor">编辑者</Option>
              <Option value="viewer">查看者</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Select>
              <Option value="active">启用</Option>
              <Option value="inactive">停用</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserManagement;
