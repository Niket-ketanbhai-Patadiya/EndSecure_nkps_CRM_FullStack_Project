import {
  Form,
  Input,
  Button,
  DatePicker,
  Select,
  Upload,
  Row,
  Col,
  Radio,
  Divider,
  message,   
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Option } = Select;

const props = {
  name: 'file',
  action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
  headers: {
    authorization: 'authorization-text',
  },
  onChange(info) {
    if (info.file.status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  },
};

  const onChange = (date, dateString) => {
  console.log(date, dateString);
};

export default function AgentForm({ onFinish, initialValues }) {

  const formattedValues = {
    ...initialValues,
    dob: initialValues?.dob ? dayjs(initialValues.dob) : null,
  };

  return (
    <>
    <Form layout="vertical" onFinish={onFinish} initialValues={formattedValues}>
      <h2 style={{ color: "#1677ff", fontWeight: "semibold" }}>Agent Information</h2>
      <Divider />
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Agent Code" name="agentCode">
            <Input placeholder="AGE-70649" disabled />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Passport-size Photo" name="photo">
            <Upload
              {...props}
            >
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Full Name (in Block letters)"
            name="fullName"
            rules={[{ required: true, message: "Please enter full name" }]}
          >
            <Input placeholder="Enter full name" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Father’s / Husband’s Name"
            name="guardianName"
            rules={[{ required: true, message: "Please enter name" }]}
          >
            <Input placeholder="Enter father/husband name" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Constitution"
            name="constitution"
            rules={[{ required: true, message: "Please select constitution!" }]}
          >
            <Radio.Group>
              <Radio value="individual">Individual</Radio>
              <Radio value="proprietorship">Proprietorship</Radio>
              <Radio value="partnership">Partnership</Radio>
              <Radio value="company">Company</Radio>
            </Radio.Group>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Date of Birth / Incorporation"
            name="dob"
            rules={[{ required: true, message: "Please select date" }]}
          >
            <DatePicker onChange={onChange} style={{ width: "100%" }} />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item
            label="Residential Address"
            name="residentialAddress"
            rules={[{ required: true, message: "Please enter residential address" }]}
          >
            <Input.TextArea rows={2} placeholder="Enter address" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Email ID"
            name="email"
            rules={[{ required: true, message: "Please enter email" }]}
          >
            <Input placeholder="Enter email" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter password" }]}
          >
            <Input.Password placeholder="Enter password" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="Mobile Number"
            name="mobile"
            rules={[{ required: true, message: "Please enter mobile number" }]}
          >
            <Input placeholder="Enter mobile number" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Alternate Contact Number"
            name="alternateContact"
            rules={[{ required: true, message: "Please enter alternate contact number" }]}
          >
            <Input placeholder="Enter alternate number" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item
            label="PAN / TIN Number"
            name="pan"
            rules={[{ required: true, message: "Please enter PAN/TIN number" }]}
          >
            <Input placeholder="Enter PAN/TIN number" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Present Occupation" name="occupation">
            <Input placeholder="Enter occupation" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Present Income" name="income">
            <Input placeholder="Enter present income" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Years in Current Employment" name="employmentYears">
            <Input placeholder="Enter years" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Qualification" name="qualification">
            <Input placeholder="Enter qualification" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Languages Known" name="languages">
            <Input placeholder="Enter languages" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={24}>
          <Form.Item label="Reference (Name and Contact)" name="reference">
            <Input.TextArea rows={2} placeholder="Enter reference name and contact" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Status" name="status">
            <Select placeholder="Select status">
              <Option value="active">Active</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Branch" name="branch">
            <Select placeholder="Select branch">
              <Option value="branch1">Branch 1</Option>
              <Option value="branch2">Branch 2</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>
      <h2 style={{ color: "#1677ff", fontWeight: "semibold", paddingBottom: 0, marginBottom: 0 }}>Bank Details</h2>
      <Divider />
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Bank Name" name="bankName">
            <Input placeholder="Enter bank name" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Bank Branch" name="bankBranch">
            <Input placeholder="Enter bank branch" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Bank Account Number" name="bankAccount">
            <Input placeholder="Enter account number" />
          </Form.Item>
        </Col>
      </Row>

      <h2 style={{ color: "#1677ff", fontWeight: "semibold", paddingBottom: 0, marginBottom: 0 }}>Infrastructure Availability</h2>
      <Divider />
      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="No. of Computers" name="computers">
            <Input placeholder="Enter number" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Telephone Lines" name="telephones">
            <Input placeholder="Enter number" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Office Space (sq. ft.)" name="officeSpace">
            <Input placeholder="Enter office space" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Owned or Rented" name="officeType">
            <Select placeholder="Select type">
              <Option value="owned">Owned</Option>
              <Option value="rented">Rented</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Form.Item label="Number of Employees" name="employees">
            <Input placeholder="Enter number of employees" />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item>
        <Button type="primary" htmlType="submit">
          Create Agent
        </Button>
      </Form.Item>
    </Form>
  </>
  );
}
