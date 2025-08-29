import { Form, Input, Button, Row, Col, Select, DatePicker, Typography } from "antd";
import { useMediaQuery } from "react-responsive";

const { Title } = Typography;

export default function ClientForm({ onFinish, loading }) {
  const isSmallScreen = useMediaQuery({ maxWidth: 320 });

  return (
    <>
      <Form layout="vertical" onFinish={onFinish} style={{ backgroundColor:"transparent"}}> 
        {/* Business Details */}
        <Title level={4} style={{ color: "#1677ff" }}>
          Business Details (Proprietorship)
        </Title>
        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Business Name"
              name="businessName"
              rules={[{ required: true, message: "Please enter business name" }]}
            >
              <Input placeholder="Enter business name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Date of Incorporation"
              name="dateOfIncorporation"
              rules={[{ required: true, message: "Please select date" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Turnover (Last 12 months)"
              name="turnover"
              rules={[{ required: true, message: "Please enter turnover" }]}
            >
              <Input placeholder="Enter turnover" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Pincode (Current Residential / Business Address)"
              name="pincode"
              rules={[{ required: true, message: "Please enter pincode" }]}
            >
              <Input placeholder="Enter pincode" />
            </Form.Item>
            <small style={{ color: "gray" }}>
              Note: One of the pincodes should be serviceable
            </small>
          </Col>
        </Row>

        {/* Personal Details */}
        <Title level={4} style={{ color: "#1677ff" }}>
          Personal Details
        </Title>
        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={8}>
            <Form.Item
              label="First Name (as per PAN)"
              name="firstName"
              rules={[{ required: true, message: "Enter first name" }]}
            >
              <Input placeholder="First name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item label="Middle Name (as per PAN)" name="middleName">
              <Input placeholder="Middle name" />
            </Form.Item>
          </Col>
          <Col xs={24} md={8}>
            <Form.Item
              label="Last Name (as per PAN)"
              name="lastName"
              rules={[{ required: true, message: "Enter last name" }]}
            >
              <Input placeholder="Last name" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Phone Number"
              name="phone"
              rules={[{ required: true, message: "Enter phone number" }]}
            >
              <Input placeholder="Enter phone number" />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Email Address"
              name="email"
              rules={[{ required: true, type: "email", message: "Enter valid email" }]}
            >
              <Input placeholder="Enter email address" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Gender"
              name="gender"
              rules={[{ required: true, message: "Select gender" }]}
            >
              <Select placeholder="Select gender">
                <Select.Option value="male">Male</Select.Option>
                <Select.Option value="female">Female</Select.Option>
                <Select.Option value="other">Other</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="PAN Number"
              name="pan"
              rules={[{ required: true, message: "Enter PAN number" }]}
            >
              <Input placeholder="Enter PAN in uppercase" />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Date of Birth (as per PAN)"
              name="dob"
              rules={[{ required: true, message: "Select date of birth" }]}
            >
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Preferred Communication Language"
              name="language"
              rules={[{ required: true, message: "Select language" }]}
            >
              <Select placeholder="Select language">
                <Select.Option value="english">English</Select.Option>
                <Select.Option value="hindi">Hindi</Select.Option>
                <Select.Option value="other">Other</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        {/* Assign Branch & Agent */}
        <Title level={4} style={{ color: "#1677ff" }}>
          Assign Branch & Agent
        </Title>
        <Row gutter={isSmallScreen ? 8 : 16}>
          <Col xs={24} md={12}>
            <Form.Item
              label="Branch"
              name="branch"
              rules={[{ required: true, message: "Select branch" }]}
            >
              <Select placeholder="Select branch">
                <Select.Option value="branch1">Branch 1</Select.Option>
                <Select.Option value="branch2">Branch 2</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} md={12}>
            <Form.Item
              label="Agent"
              name="agent"
              rules={[{ required: true, message: "Select agent" }]}
            >
              <Select placeholder="Select agent">
                <Select.Option value="agent1">Agent 1</Select.Option>
                <Select.Option value="agent2">Agent 2</Select.Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        {/* Submit */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block={isSmallScreen}
            loading={loading}
          >
            Add Client
          </Button>
        </Form.Item>
      </Form>
    </>
  );
}
