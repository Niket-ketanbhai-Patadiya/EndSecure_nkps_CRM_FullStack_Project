// 

import React, { useEffect, useState, useMemo } from "react";
import { Layout, theme, Grid } from "antd";
import Sidebar from "../components/Sidebar";
import HeaderBar from "../components/HeaderBar";
import { Outlet } from "react-router-dom";

const { Content, Footer } = Layout;
const { useBreakpoint } = Grid;

const LayoutWrapper = () => {
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  const [collapsed, setCollapsed] = useState(isMobile);

  useEffect(() => {
    setCollapsed(isMobile);
  }, [isMobile]);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const user = useMemo(
    () => ({
      name: "John Doe",
      email: "john.doe@example.com",
      role: "Master",
    }),
    []
  );

  const sidebarWidth = isMobile ? 0 : collapsed ? 80 : 200;

  const styles = {
    layout: { minHeight: "100vh" },
    mainLayout: {
      paddingLeft: isMobile ? 0 : sidebarWidth,
      transition: "none",
    },
    content: {
      margin: "24px 16px",
      padding: 24,
      minHeight: 280,
      background: colorBgContainer,
      borderRadius: borderRadiusLG,
    },
    footer: { textAlign: "center", backgroundColor: colorBgContainer },
  };

  return (
    <Layout style={styles.layout}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} user={user} />

      <Layout style={styles.mainLayout}>
        <HeaderBar collapsed={collapsed} setCollapsed={setCollapsed} />
        <Content style={styles.content}>
          <Outlet /> {/* ✅ only Outlet here */}
        </Content>
        <Footer style={styles.footer}>
          Business CRM © {new Date().getFullYear()} All rights reserved.
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutWrapper;
