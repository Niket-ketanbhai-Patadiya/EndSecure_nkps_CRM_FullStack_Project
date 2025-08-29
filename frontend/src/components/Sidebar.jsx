// import React, { useEffect } from "react";
// import { Layout, Menu, Grid } from "antd";
// import {
//   PieChartOutlined,
//   BranchesOutlined,
//   SolutionOutlined,
//   IdcardOutlined,
// } from "@ant-design/icons";
// import SidebarUserInfo from "./SidebarUserInfo";
// import { useNavigate, useLocation } from "react-router-dom";

// const { Sider } = Layout;
// const { useBreakpoint } = Grid;

// const menuItems = [
//   { key: "/home", icon: <PieChartOutlined />, label: "Dashboard" },
//   { key: "/branch", icon: <BranchesOutlined />, label: "Branch" },
//   { key: "/agent", icon: <SolutionOutlined />, label: "Agent" },
//   { key: "/client", icon: <IdcardOutlined />, label: "Client" },
// ];

// const Sidebar = ({ collapsed, setCollapsed, user }) => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const screens = useBreakpoint();

//   // Detect mobile
//   const isMobile = !screens.md;

//   // 👇 Whenever it becomes mobile, force hide sidebar
//   useEffect(() => {
//     if (isMobile) {
//       setCollapsed(true); // always collapse on mobile
//     }
//     console.log("isMobile21:", isMobile);
//   }, [isMobile]);
//   console.log("isMobile22:", isMobile);

//   // Active menu highlight
//   let selectedKey = "/home";
//   if (location.pathname.startsWith("/branch")) {
//     selectedKey = "/branch";
//   } else if (location.pathname.startsWith("/agent")) {
//     selectedKey = "/agent";
//   } else if (location.pathname.startsWith("/client")) {
//     selectedKey = "/client";
//   }

//   return (
//     <Sider
//       trigger={null}
//       collapsible
//       collapsed={collapsed && !isMobile}
//       collapsedWidth={isMobile ? 0 : 80}
//       width={200}
//       style={{
//         position: "fixed",
//         top: 0,
//         bottom: 0,
//         height: "100vh",
//         zIndex: 2000,
//         overflow: "hidden",
//       }}
//     >
//       {/* CRM Heading */}
//       <div
//         style={{
//           padding: "12px",
//           background: "#001529",
//           color: "#fff",
//           textAlign: collapsed && !isMobile ? "center" : "left",
//           display: "flex",
//           alignItems: "center",
//           gap: "10px",
//           flexShrink: 0,
//         }}
//       >
//         <div
//           style={{
//             backgroundColor: "#87d068",
//             color: "#fff",
//             borderRadius: "50%",
//             width: 35,
//             height: 35,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             fontWeight: "bold",
//             flexShrink: 0,
//           }}
//         >
//           CRM
//         </div>
//         {!collapsed && !isMobile && (
//           <div style={{ fontWeight: "600", fontSize: "14px" }}>CRM System</div>
//         )}
//       </div>

//       {/* Menu */}
//       <div style={{ flex: 1, overflow: "hidden" }}>
//         <Menu
//           theme="dark"
//           mode="inline"
//           selectedKeys={[selectedKey]}
//           items={menuItems}
//           onClick={({ key }) => {
//             navigate(key);
//             if (isMobile) setCollapsed(true); // close menu on mobile after clicking
//           }}
//         />
//       </div>

//       {/* User Info */}
//       <div style={{ marginTop: "auto", bottom: 0 }}>
//         <SidebarUserInfo user={user} collapsed={collapsed && !isMobile} />
//       </div>
//     </Sider>
//   );
// };

// export default Sidebar;


import React, { useEffect } from "react";
import { Layout, Menu, Grid } from "antd";
import {
  PieChartOutlined,
  BranchesOutlined,
  SolutionOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import SidebarUserInfo from "./SidebarUserInfo";
import { useNavigate, useLocation } from "react-router-dom";

const { Sider } = Layout;
const { useBreakpoint } = Grid;

const menuItems = [
  { key: "/home", icon: <PieChartOutlined />, label: "Dashboard" },
  { key: "/branch", icon: <BranchesOutlined />, label: "Branch" },
  { key: "/agent", icon: <SolutionOutlined />, label: "Agent" },
  { key: "/client", icon: <IdcardOutlined />, label: "Client" },
];

const Sidebar = ({ collapsed, setCollapsed, user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();

  // Detect mobile
  const isMobile = !screens.md;

  // 👇 On mobile, start collapsed
  useEffect(() => {
    if (isMobile) {
      setCollapsed(true);
    }
  }, [isMobile]);

  // Active menu highlight
  let selectedKey = "/home";
  if (location.pathname.startsWith("/branch")) {
    selectedKey = "/branch";
  } else if (location.pathname.startsWith("/agent")) {
    selectedKey = "/agent";
  } else if (location.pathname.startsWith("/client")) {
    selectedKey = "/client";
  }

  return (
    <>
      {/* Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed && !isMobile}
        collapsedWidth={isMobile ? 0 : 80}
        width={200}
        style={{
          position: isMobile ? "fixed" : "fixed",
          left: collapsed && isMobile ? "-200px" : "0",
          top: 0,
          bottom: 0,
          height: "100vh",
          zIndex: 2000,
          overflow: "hidden",
          transition: "all 0.3s ease",
        }}
      >
        {/* CRM Heading */}
        <div
          style={{
            padding: "12px",
            background: "#001529",
            color: "#fff",
            textAlign: collapsed && !isMobile ? "center" : "left",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              backgroundColor: "#87d068",
              color: "#fff",
              borderRadius: "50%",
              width: 35,
              height: 35,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              flexShrink: 0,
            }}
          >
            CRM
          </div>
          {!collapsed && !isMobile && (
            <div style={{ fontWeight: "600", fontSize: "14px" }}>
              CRM System
            </div>
          )}
        </div>

        {/* Menu */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={({ key }) => {
              navigate(key);
              if (isMobile) setCollapsed(true); // close menu on mobile after clicking
            }}
          />
        </div>

        {/* User Info */}
        <div style={{ marginTop: "auto", bottom: 0 }}>
          <SidebarUserInfo user={user} collapsed={collapsed && !isMobile} />
        </div>
      </Sider>

      {/* 👉 Overlay on mobile when sidebar is open */}
      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.3)",
            zIndex: 1000,
          }}
        />
      )}
    </>
  );
};

export default Sidebar;
