import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Layout, Menu } from "antd";
import TeacherList from "./pages/Teachers/TeacherList";
import PositionList from "./pages/Positions/PositionList";

const { Header, Content } = Layout;

const AppLayout = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      label: <Link to="/">Giáo viên</Link>,
    },
    {
      key: "/positions",
      label: <Link to="/positions">Vị trí công tác</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" , width: "100%"}}>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Header>

      <Content style={{ padding: 24, width: "100%" }}>
        <Routes>
          <Route path="/" element={<TeacherList />} />
          <Route path="/positions" element={<PositionList />} />
        </Routes>
      </Content>
    </Layout>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
