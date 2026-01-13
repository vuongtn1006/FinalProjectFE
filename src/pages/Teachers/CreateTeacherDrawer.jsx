import {
  Drawer,
  Form,
  Input,
  Button,
  Select,
  DatePicker,
  Table,
  message,
} from "antd";
import { useEffect, useState } from "react";
import { createTeacher } from "../../api/teacher.api";
import { getPositions } from "../../api/position.api";

const CreateTeacherDrawer = ({ open, onClose, reload }) => {
  const [form] = Form.useForm();
  const [positions, setPositions] = useState([]);
  const [degrees, setDegrees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getPositions()
      .then(res => setPositions(res.data || []))
      .catch(() => setPositions([]));
  }, []);

  /**
   * SUBMIT
   */
  const submit = async values => {
    const payload = {
      user: {
        name: values.name,
        email: values.email || undefined,
        phoneNumber: values.phone || undefined,
        address: values.address || undefined,
      },
      teacher: {
        isActive: true,
        startDate: values.startDate
          ? values.startDate.toISOString()
          : null,
        teacherPositions: values.positions || [],
        degrees: degrees.map(d => ({
          degreeType: d.degreeType, // ✅ QUAN TRỌNG
          school: d.school,
          major: d.major,
          year: d.year || null,
          isGraduated: d.isGraduated,
        })),
      },
    };

    console.log("CREATE TEACHER PAYLOAD:", payload);

    try {
      setLoading(true);
      await createTeacher(payload);
      message.success("Tạo giáo viên thành công");
      reload?.();
      onClose?.();
      form.resetFields();
      setDegrees([]);
    } catch (err) {
      console.error("CREATE TEACHER ERROR:", err);
      message.error(
        err?.response?.data?.message || "Tạo giáo viên thất bại"
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * ADD DEGREE
   */
  const addDegree = () => {
    setDegrees(prev => [
      ...prev,
      {
        degreeType: "BACHELOR", // ✅ đúng key
        school: "",
        major: "",
        year: null,
        isGraduated: true,
      },
    ]);
  };

  /**
   * DEGREE TABLE
   */
  const columns = [
    {
      title: "Bậc học",
      width: 160,
      render: (_, r, i) => (
        <Select
          value={r.degreeType}
          style={{ width: "100%" }}
          onChange={v => {
            const d = [...degrees];
            d[i].degreeType = v;
            setDegrees(d);
          }}
          options={[
            { label: "Cử nhân", value: "BACHELOR" },
            { label: "Thạc sĩ", value: "MASTER" },
            { label: "Tiến sĩ", value: "DOCTOR" },
          ]}
        />
      ),
    },
    {
      title: "Trường",
      render: (_, r, i) => (
        <Input
          value={r.school}
          onChange={e => {
            const d = [...degrees];
            d[i].school = e.target.value;
            setDegrees(d);
          }}
        />
      ),
    },
    {
      title: "Chuyên ngành",
      render: (_, r, i) => (
        <Input
          value={r.major}
          onChange={e => {
            const d = [...degrees];
            d[i].major = e.target.value;
            setDegrees(d);
          }}
        />
      ),
    },
  ];

  return (
    <Drawer
      title="Tạo thông tin giáo viên"
      size="large"
      open={open}
      onClose={onClose}
      destroyOnClose
    >
      <Form layout="vertical" form={form} onFinish={submit}>
        <Form.Item
          label="Họ và tên"
          name="name"
          rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[{ type: "email", message: "Email không hợp lệ" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Số điện thoại" name="phone">
          <Input />
        </Form.Item>

        <Form.Item label="Địa chỉ" name="address">
          <Input />
        </Form.Item>

        <Form.Item label="Ngày bắt đầu" name="startDate">
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item label="Vị trí công tác" name="positions">
          <Select
            mode="multiple"
            placeholder="Chọn vị trí công tác"
            options={positions.map(p => ({
              label: p.name,
              value: p._id,
            }))}
          />
        </Form.Item>

        <Button onClick={addDegree} style={{ marginBottom: 12 }}>
          Thêm học vị
        </Button>

        <Table
          columns={columns}
          dataSource={degrees}
          pagination={false}
          rowKey={(_, i) => i}
        />

        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
          style={{ marginTop: 16 }}
        >
          Lưu
        </Button>
      </Form>
    </Drawer>
  );
};

export default CreateTeacherDrawer;
