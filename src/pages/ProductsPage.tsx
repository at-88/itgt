import { useState, useEffect } from "react";
import { Table, Input, Button, Space, Typography, notification, Modal, Form } from "antd";
import { SyncOutlined, EllipsisOutlined, PlusCircleOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { useGetProductsQuery } from "../api/productApi";
import type { IProduct } from "../types";

const { Title } = Typography;

const ProductsPage: React.FC = () => {
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const { data, isLoading, refetch, isFetching } = useGetProductsQuery(debouncedSearch);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [inputValue, setInputValue] = useState("");

  const columns: ColumnsType<IProduct> = [
    { title: "Наименование", dataIndex: "title", key: "title" },
    { title: "Вендор", dataIndex: "brand", key: "brand" },
    { title: "Артикул", dataIndex: "sku", key: "sku" },
    {
      title: "Оценка",
      dataIndex: "rating",
      key: "rating",
      sorter: (a, b) => a.rating - b.rating,
      render: (rating: number) => <span style={{ color: rating < 3 ? "red" : "inherit", fontWeight: rating < 3 ? "bold" : "normal" }}>{rating}</span>,
    },
    {
      title: "Цена, ₽",
      dataIndex: "price",
      key: "price",
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: "",
      key: "actions",
      render: (_, record) => (
        <Button
          type="default"
          shape="circle"
          icon={<EllipsisOutlined />}
          onClick={() => {
            console.log("Редактируем товар:", record);
          }}
        />
      ),
    },
  ];

  const handleAddSubmit = (values: any) => {
    console.log("Новый товар:", values);

    notification.success({
      message: "Товар добавлен",
      description: `Товар "${values.title}" успешно создан!`,
      placement: "topRight",
    });

    setIsModalOpen(false);
    form.resetFields();
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(inputValue);
    }, 500);

    return () => clearTimeout(handler);
  }, [inputValue]);

  return (
    <div style={{ padding: "36px 0" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 50% 1fr",
          alignItems: "center",
          width: "100%",
          marginBottom: 32,
          padding: "26px 30px",
          backgroundColor: "#ffffff",
        }}
      >
        <Title level={2} style={{ margin: 0, whiteSpace: "nowrap", justifySelf: "start" }}>
          Товары
        </Title>

        <Input placeholder="Найти ..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} allowClear size="large" style={{ width: "100%" }} />
      </div>

      <Space
        orientation="vertical"
        size="middle"
        style={{
          display: "flex",
          gap: "40px",
          padding: "26px 30px",
          backgroundColor: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Title level={4} style={{ margin: 0, whiteSpace: "nowrap" }}>
            Все позиции
          </Title>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <Button icon={<SyncOutlined spin={isFetching} />} onClick={() => refetch()} title="Обновить данные" />
            <Button type="primary" icon={<PlusCircleOutlined />} onClick={() => setIsModalOpen(true)}>
              Добавить
            </Button>
          </div>
        </div>

        <Table
          rowSelection={{ type: "checkbox" }}
          columns={columns}
          // dataSource={data?.products}
          // чтобы поиск был только по заголовкам
          dataSource={data?.products.filter((product) => product.title.toLowerCase().includes(debouncedSearch.toLowerCase()))}
          loading={isLoading}
          rowKey="id"
          pagination={{
            pageSize: 5,
            showSizeChanger: false,
            showTotal: (total, range) => (
              <span style={{ marginRight: "auto" }}>
                Показано {range[0]}-{range[1]} из {total}
              </span>
            ),
          }}
        />
      </Space>
      <Modal title="Добавить новый товар" open={isModalOpen} onCancel={() => setIsModalOpen(false)} onOk={() => form.submit()} okText="Добавить" cancelText="Отмена">
        <Form form={form} layout="vertical" onFinish={handleAddSubmit}>
          <Form.Item name="title" label="Наименование" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="brand" label="Вендор" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="sku" label="Артикул" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Цена, ₽" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductsPage;
