import React, { useState } from "react";
import { Modal, Form, Input, Button } from "antd";

export default function ChangePasswordModal({ visible, onClose, onSubmit }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      // Simulate API call (replace with actual API)
      setTimeout(() => {
        setLoading(false);
        onSubmit(values); // Pass values to parent
        form.resetFields();
        onClose();
      }, 1000);
    } catch (error) {
      console.log("Validation Failed:", error);
    }
  };

  const handleCancel = () => {
    form.resetFields(); // ✅ reset inputs & clear validation
    onClose();
  };

  return (
    <Modal
      title="Change Password"
      open={visible}
      onCancel={handleCancel} // ✅ use new cancel handler
      footer={[
        <Button key="cancel" onClick={handleCancel}>
          Cancel
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={loading}
          onClick={handleOk}
        >
          Change
        </Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="newPassword"
          label="New Password"
          rules={[{ required: true, message: "Please enter new password" }]}
        >
          <Input.Password placeholder="Enter new password" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          label="Confirm Password"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Please confirm password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match!"));
              },
            }),
          ]}
        >
          <Input.Password placeholder="Confirm new password" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
