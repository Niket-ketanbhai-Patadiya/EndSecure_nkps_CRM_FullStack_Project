import { Table, Button, Dropdown, Tag } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ChangePasswordModal from "../Modals/ChangePasswordModal";


const data = [
  {
    id: 1,
    agentCode: "AGE-57247",
    agentName: "Uta Holcomb",
    agentEmail: "tyxebyto@mailinator.com",
    mobile: "453",
    branchName: "Enndsecure",
    branchEmail: "endsecure@gmail.com",
    status: "ACTIVE",
  },
  {
    id: 2,
    agentCode: "AGE-53664",
    agentName: "Stephanie Jackson",
    agentEmail: "kasa@mailinator.com",
    mobile: "533",
    branchName: "Enndsecure",
    branchEmail: "endsecure@gmail.com",
    status: "ACTIVE",
  },
];


export default function AgentTable({ data }) {
  const navigate = useNavigate();

  // ✅ state for password modal
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);

  // ✅ open modal
  const handleOpenPasswordModal = (record) => {
    setSelectedAgent(record);
    setIsPasswordModalVisible(true);
  };

  // ✅ close modal
  const handleClosePasswordModal = () => {
    setIsPasswordModalVisible(false);
    setSelectedAgent(null);
  };

  const columns = [
    {
      title: "Agent Code",
      dataIndex: "agentCode",
      key: "agentCode",
    },
    {
      title: "Agent Info",
      key: "agentInfo",
      render: (_, record) => (
        <div>
          <div>
            <strong>Name:</strong> {record.agentName}
          </div>
          <div>
            <strong>Email:</strong> {record.agentEmail}
          </div>
        </div>
      ),
    },
    {
      title: "Mobile Number",
      dataIndex: "mobile",
      key: "mobile",
    },
    {
      title: "Branch Info",
      key: "branchInfo",
      render: (_, record) => (
        <div>
          <div>
            <strong>Name:</strong> {record.branchName}
          </div>
          <div>
            <strong>Email:</strong> {record.branchEmail}
          </div>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={status === "ACTIVE" ? "green" : "red"}>{status}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => {
        const menuItems = [
          {
            key: "view",
            label: "View",
            onClick: () => navigate(`/agent/view/${record.id}`),
          },
          {
            key: "edit",
            label: "Edit",
            onClick: () => navigate(`/agent/edit/${record.id}`),
          },
          {
            key: "changePassword",
            label: "Change Password",
            onClick: () => handleOpenPasswordModal(record),
          },
          {
            key: "delete",
            label: "Delete",
            danger: true,
          },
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
    <>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 5 }}
      />

      {/* ✅ Change Password Modal */}
      {selectedAgent && (
        <ChangePasswordModal
          visible={isPasswordModalVisible}
          onClose={handleClosePasswordModal}
          userId={selectedAgent.id}
          userType="agent"
        />
      )}
    </>
  );
}
