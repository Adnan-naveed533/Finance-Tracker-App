import Icon, { AppstoreAddOutlined,
     BarChartOutlined,
     DollarCircleOutlined,
     DollarOutlined,
     LogoutOutlined, 
    MenuOutlined, 
    UserOutlined 
} from "@ant-design/icons";
import { Button, Image, Layout, Menu, theme } from "antd";
import { useState } from "react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import useSWR from "swr";
import fetcher from "../../../utils/fetcher.js";
import Loader from "../../Shared/Loader.jsx";
import { toast } from "react-toastify";
import http from "../../../utils/http.js";
// import simpleLogo1 from './simple1.jpeg';
// import simpleDesign from './image1.jpeg'
import MyLogo from './file.svg?react';

const { Sider, Header, Content, Footer } = Layout;

const items = [
    {
        key: "/app/admin/dashboard",
        label: "Dashboard",
        icon: <AppstoreAddOutlined />
    },
    {
        key: "/app/admin/report",
        label: "Reports",
        icon: <BarChartOutlined />
    },
    {
        key: "/app/admin/users",
        label: "Users",
        icon: <UserOutlined />
    },
]

const AdminLayout = () => {

    const navigate = useNavigate();

    const { pathname } = useLocation();
    console.log(pathname);

    const [open, setOpen] = useState(false)

    const [loading, setLoading] = useState(false)

    const handleNavigate = (menu) => {
        navigate(menu.key);
    }


    const siderStyle = {
        overflow: 'auto',
        height: '100vh',
        position: 'sticky',
        insetInlineStart: 0,
        top: 0,
        bottom: 0,
        scrollbarWidth: 'thin',
        scrollbarGutter: 'stable',

    };
    const headerStyle = {
        position: 'sticky',
        top: 0,
        zIndex: 1,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: 0,
    }

    const logout = async () => {
        try {
            setLoading(true);
            await http.get("/api/user/logout");
            navigate("/");
            setLoading(false);

        } catch (err) {
            setLoading(false);
            toast.error(err.response ? err.response.data.message : err.message)
        }

    }

    const {
        token: { colorBgContainer, borderRadiusLg }
    } = theme.useToken();

    return (
        <Layout className="!min-h-screen">
            <Sider style={siderStyle} collapsible collapsed={open}>
                <div className="flex items-center justify-center my-4" >
                    <MyLogo
                        width={60}
                        height={60}
                        fill="white"  // ← dark background pe white logo
                    />
                </div>
                <Menu
                    defaultSelectedKeys={[pathname]}
                    theme="dark"
                    items={items}
                    onClick={handleNavigate}
                />
            </Sider>
            <Layout>
                <Header style={headerStyle} className="flex items-center justify-between !px-5 !bg-white !shadow">
                    <Button
                        onClick={() => setOpen(!open)}
                        icon={<MenuOutlined />}
                    />
                    <Button
                        icon={<LogoutOutlined />}
                        onClick={logout}
                        loading={loading}
                    />

                </Header>
                <Content
                    style={{
                        margin: '4px 8px',
                        padding: 4,
                        minHeight: 280,
                        background: colorBgContainer,
                        borderRadius: borderRadiusLg,
                    }}
                >
                    <Outlet />
                </Content>

            </Layout>
        </Layout>
    )
}
export default AdminLayout;