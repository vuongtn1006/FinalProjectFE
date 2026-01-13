import { Table, Button, Tag } from "antd";
import { useEffect, useState } from "react";
import { getPositions } from "../../api/position.api.js";
import CreatePositionDrawer from "./CreatePositionDrawer";

const PositionList = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchData = async () => {
    const res = await getPositions();
    setData(res.data || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const columns = [
    {
      title: "Mã",
      dataIndex: "code",
      width: 120,
    },
    {
      title: "Tên",
      dataIndex: "name",
      width: 200,
    },
    {
      title: "Trạng thái",
      width: 140,
      render: (_, r) => (
        <Tag color={r.isActive ? "green" : "red"}>
          {r.isActive ? "Hoạt động" : "Ngừng"}
        </Tag>
      ),
    },
    {
      title: "Mô tả",
      dataIndex: "des",
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        padding: 24,
        boxSizing: "border-box",
        background: "#f5f7fa",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>Danh sách vị trí công tác</h2>
        <Button type="primary" onClick={() => setOpen(true)}>
          Tạo vị trí
        </Button>
      </div>

      {/* Table */}
      <Table
        rowKey="_id"
        columns={columns}
        dataSource={data}
        bordered
        style={{
          width: "100%",
          background: "#fff",
        }}
        scroll={{ x: "max-content" }}
      />

      <CreatePositionDrawer
        open={open}
        onClose={() => setOpen(false)}
        reload={fetchData}
      />
    </div>
  );
};

export default PositionList;
