import React from "react";
import { Avatar } from "antd";

const SidebarUserInfo = ({ user, collapsed }) => {
  if (!user) return null;

  return (
    <div
      style={{
        padding: "12px",
        background: "#001529",
        color: "#fff",
        textAlign: collapsed ? "center" : "left",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        flexShrink: 0,
      }}
    >
      <Avatar
        style={{
          verticalAlign: "middle",
          flexShrink: 0,
          backgroundColor: "#87d068",
        }}
        size={40}
      >
        {user.name.charAt(0).toUpperCase()}
      </Avatar>

      {!collapsed && (
        <div style={{ lineHeight: "1.2" }}>
          <div style={{ fontWeight: "600", fontSize: "14px" }}>{user.name}</div>
          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>
            {user.email}
          </div>
          <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>
            {user.role}
          </div>
        </div>
      )}
    </div>
  );
};

export default SidebarUserInfo;
