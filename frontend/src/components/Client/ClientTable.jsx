// import { Table, Button, Dropdown, Menu } from "antd";
// import { EllipsisOutlined } from "@ant-design/icons";



// export default function ClientTable({ data }) {
//     const columns = [
//         {
//             title: "Sr. No.",
//             key: "index",
//             render: (_, __, index) => index + 1, // Auto numbering
//         },
//         { title: "Client Name", dataIndex: "name", key: "name" },
//         { title: "Client Email", dataIndex: "email", key: "email" },
//         { title: "Phone Number", dataIndex: "phone", key: "phone" },
//         { title: "Company", dataIndex: "company", key: "company" },
//         { title: "Address", dataIndex: "address", key: "address" },
//         {
//             title: "Actions",
//             key: "actions",
//             render: (_, record) => {
//                 const menuItems = [
//                     { key: "view", label: "View" },
//                     { key: "edit", label: "Edit" },
//                     { key: "delete", label: "Delete", danger: true },
//                 ];

//                 return (
//                     <Dropdown
//                         menu={{ items: menuItems }}
//                         trigger={["click"]}
//                         placement="bottomRight"
//                     >
//                         <Button icon={<EllipsisOutlined />} />
//                     </Dropdown>
//                 );
//             },
//         },
//     ];

//     return (
//         <Table
//             columns={columns}
//             dataSource={data}
//             rowKey="id"
//             pagination={{ pageSize: 5 }}
//             scroll={{ x: true }} // ✅ scrolls on smaller screens
//         />
//     );
// }


import { useState, useEffect } from "react";
import { Table, Button, Dropdown, Tag } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";

export default function ClientTable() {
  const [data, setData] = useState([]);

  // ✅ Dummy data (replace later with backend API)
  useEffect(() => {
    const dummyData = [
      {
        id: 1,
        email: "kalovujafu@mailinator.com",
        status: "APPROVE",
        phone: "708",
        agent: "Uta Holcomb",
        branch: "Enndsecure",
      },
      {
        id: 2,
        email: "bhavyukani1@gmail.com",
        status: "APPROVE",
        phone: "0987654321",
        agent: "Uta Holcomb",
        branch: "Enndsecure",
      },
      {
        id: 3,
        email: "vycyny@mailinator.com",
        status: "REJECT",
        phone: "422",
        agent: "Stephanie Jackson",
        branch: "Enndsecure",
      },
      {
        id: 4,
        email: "dicebi@mailinator.com",
        status: "PENDING",
        phone: "94",
        agent: "Stephanie Jackson",
        branch: "Enndsecure",
      },
    ];
    setData(dummyData);
  }, []);

  const columns = [
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        let color = "default";
        if (status === "APPROVE") color = "green";
        else if (status === "REJECT") color = "red";
        else if (status === "PENDING") color = "orange";

        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Agent",
      dataIndex: "agent",
      key: "agent",
    },
    {
      title: "Branch",
      dataIndex: "branch",
      key: "branch",
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        const menuItems = [
          { key: "view", label: "View" },
          { key: "edit", label: "Edit" },
          { key: "delete", label: "Delete", danger: true },
        ];

        return (
          <Dropdown
            menu={{ items: menuItems }}
            trigger={["click"]}
            placement="bottomRight"
          >
            <Button icon={<EllipsisOutlined />} />
          </Dropdown>
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      pagination={{ pageSize: 5 }}
    />
  );
}
