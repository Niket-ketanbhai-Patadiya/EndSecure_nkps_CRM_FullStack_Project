import { Table, Button, Dropdown, Drawer } from "antd";
import { EllipsisOutlined } from "@ant-design/icons";
import ChangePasswordModal from "../Modals/ChangePasswordModal";
import BranchForm from "./BranchForm";
import { useState } from "react";

export default function BranchTable({ data }) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState(null);

  // ------------------ Change Password Modal ------------------
  const handleOpenModal = (record) => {
    setSelectedBranch(record);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedBranch(null);
  };

  const handlePasswordChange = (values) => {
    console.log("Password changed for branch:", selectedBranch, values);
    // TODO: API call for password update
    handleCloseModal();
  };

  // ------------------ Drawer for Edit ------------------
  const handleOpenDrawer = (record) => {
    setSelectedBranch(record);
    setIsDrawerVisible(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerVisible(false);
    setSelectedBranch(null);
  };

  const handleUpdate = (values) => {
    console.log("Updating branch:", values);
    // TODO: API call for updating branch
    handleCloseDrawer();
  };

  // ------------------ Actions Menu ------------------
  const handleMenuClick = (key, record) => {
    if (key === "view") {
      console.log("View branch:", record.id);
      // navigate(`/branch/view/${record.id}`) if needed
    }
    if (key === "edit") handleOpenDrawer(record);
    if (key === "changePassword") handleOpenModal(record);
    if (key === "delete") {
      console.log("Delete branch:", record.id);
      // TODO: Delete API call
    }
  };

  const menuItems = (record) => [
    { key: "view", label: "View", onClick: () => handleMenuClick("view", record) },
    { key: "edit", label: "Edit", onClick: () => handleMenuClick("edit", record) },
    { key: "changePassword", label: "Change Password", onClick: () => handleMenuClick("changePassword", record) },
    { key: "delete", label: "Delete", danger: true, onClick: () => handleMenuClick("delete", record) },
  ];

  // ------------------ Table Columns ------------------
  const columns = [
    {
      title: "Sr. No.",
      key: "index",
      render: (_, __, index) => index + 1,
    },
    { title: "Branch Name", dataIndex: "name", key: "name" },
    { title: "Branch Email", dataIndex: "branchEmail", key: "branchEmail" },
    { title: "City", dataIndex: "city", key: "city" },
    { title: "Address", dataIndex: "address", key: "address" },
    { title: "Manager Name", dataIndex: "manager", key: "manager" },
    { title: "Manager Email", dataIndex: "managerEmail", key: "managerEmail" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Dropdown
          menu={{ items: menuItems(record) }}
          trigger={["click"]}
          placement="bottomRight"
        >
          <Button icon={<EllipsisOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={{ pageSize: 5 }}
        scroll={{ x: true }}
      />

      {/* Change Password Modal */}
      <ChangePasswordModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        onSubmit={handlePasswordChange}
      />

      {/* ✅ Drawer for Editing Branch */}
      <Drawer
        title={`Edit Branch - ${selectedBranch?.name || ""}`}
        placement="right"
        width="50%"
        onClose={handleCloseDrawer}
        open={isDrawerVisible}
        destroyOnClose
        zIndex={3000}
      >
        {selectedBranch && (
          <BranchForm
            initialValues={selectedBranch}
            onSubmit={handleUpdate}
            submitText="Update Branch"
          />
        )}
      </Drawer>
    </>
  );
}
