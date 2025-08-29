import React from "react";
import { Button, Layout } from "antd";
import { MenuFoldOutlined, MenuUnfoldOutlined, LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Header } = Layout;

const HeaderBar = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();

  return (
    <Header
      style={{
        padding: 0,
        background: "#fff",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Button
        type="text"
        aria-label="Toggle sidebar"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{
          fontSize: "16px",
          width: 64,
          height: 64,
        }}
      />
      <span
        style={{
          fontSize: "18px",
          fontWeight: 600,
          marginLeft: "5px",
          color: "#1677ff",
        }}
      >
        CRM Dashboard
      </span>
      <div style={{ marginLeft: "auto", paddingRight: "20px" }}>
        <Button
          danger
          variant="outlined"
          icon={<LogoutOutlined />}
          onClick={() => navigate("/login")}
        >
          Logout
        </Button>
      </div>
    </Header>
  );
};

export default HeaderBar;
