import { Button, Table, Tag } from "antd";
import { useEffect, useState } from "react";
import { getTeachers } from "../../api/teacher.api.js";
import CreateTeacherDrawer from "./CreateTeacherDrawer";

const TeacherList = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);

  const fetchData = async () => {
    const res = await getTeachers({ page: 1, limit: 10 });
    setData(res.data.data || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const columns = [
    {
      title: "Giáo viên",
      render: (_, r) => (
        <div>
          <b>{r.name}</b>
          <div style={{ color: "#888" }}>{r.email}</div>
        </div>
      ),
    },
    {
      title: "Trình độ",
      render: (_, r) =>
        r.degrees?.length
          ? `${r.degrees[0].degreeType} - ${r.degrees[0].major}`
          : "N/A",
    },
    {
      title: "Vị trí công tác",
      render: (_, r) =>
        r.positions?.length
          ? r.positions.map(p => p.name).join(", ")
          : "N/A",
    },
    {
      title: "Địa chỉ",
      dataIndex: "address",
    },
    {
      title: "Trạng thái",
      render: (_, r) =>
        r.isActive ? (
          <Tag color="green">Đang công tác</Tag>
        ) : (
          <Tag color="red">Ngừng</Tag>
        ),
    },
    {
      title: "Hành động",
      render: () => <Button size="small">Chi tiết</Button>,
    },
  ];

  return (
  <div
    style={{
      width: "100%",
      padding: 24,
      boxSizing: "border-box",
      background: "#f5f7fa",
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
      }}
    >
      <h2 style={{ margin: 0 }}>Danh sách giáo viên</h2>
      <Button type="primary" onClick={() => setOpen(true)}>
        Tạo giáo viên
      </Button>
    </div>

    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      bordered
      style={{ width: "100%" }}
      scroll={{ x: "100%" }}
    />

    <CreateTeacherDrawer
      open={open}
      onClose={() => setOpen(false)}
      reload={fetchData}
    />
  </div>
);
};

export default TeacherList;
