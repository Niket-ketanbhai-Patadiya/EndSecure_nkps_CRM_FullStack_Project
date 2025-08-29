import { Form, Input, Button, Row, Col, Select, Typography } from "antd";
import { useMediaQuery } from "react-responsive";

const { TextArea } = Input;

export default function BranchForm({  initialValues = {},onFinish, loading }) {
  // ✅ Hook must be inside the component
  const isSmallScreen = useMediaQuery({ maxWidth: 320 });

  return (
    <>
      <Form layout="vertical"  
      initialValues={initialValues}
      onFinish={onFinish}
      >
        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Branch Name"
              name="name"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter branch name" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Branch Email"
              name="branchEmail"
              rules={[{ required: true, type: "email" }]}
            >
              <Input placeholder="Enter branch email" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Manager Name"
              name="manager"
              rules={[{ required: true }]}
            >
              <Input placeholder="Enter manager name" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Manager Email"
              name="managerEmail"
              rules={[{ required: true, type: "email" }]}
            >
              <Input placeholder="Enter manager email" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true }]}
            >
              <Input.Password placeholder="Enter password" />
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12}>
            <Form.Item label="City" name="city" rules={[{ required: true }]}>
              <Input placeholder="Enter city" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} sm={24} md={12}>
            <Form.Item
              label="Status"
              name="status"
              rules={[{ required: true }]}
            >
              <Select placeholder="Select status">
                <Select.Option value="active">Active</Select.Option>
                <Select.Option value="inactive">Inactive</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Address" name="address" rules={[{ required: true }]}>
          <TextArea rows={3} placeholder="Enter full branch address" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block={isSmallScreen} // full width on <=320px
            loading={loading}
          >
            Create
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
