import { Drawer, Form, Input, Button } from "antd";
import axiosClient from "../../api/axiosClient";

const CreatePositionDrawer = ({ open, onClose, onSuccess }) => {
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    await axiosClient.post("/teacher-positions", values);
    form.resetFields();
    onClose();
    onSuccess();
  };

  return (
    <Drawer title="Tạo vị trí" open={open} onClose={onClose}>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item name="name" label="Tên" required><Input /></Form.Item>
        <Form.Item name="code" label="Mã" required><Input /></Form.Item>
        <Form.Item name="des" label="Mô tả"><Input /></Form.Item>
        <Button type="primary" htmlType="submit">Lưu</Button>
      </Form>
    </Drawer>
  );
};

export default CreatePositionDrawer;
