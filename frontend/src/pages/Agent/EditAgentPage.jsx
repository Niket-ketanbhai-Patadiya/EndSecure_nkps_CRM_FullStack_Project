import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button, Divider } from "antd";
import AgentForm from "../../components/Agent/AgentForm";
import { useMediaQuery } from "react-responsive";
import { Layout } from "antd";

export default function EditAgentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { Content } = Layout;
  const isSmallScreen = useMediaQuery({ maxWidth: 320 });

  // TODO: fetch agent details from API using id
  const agent = {
    id,
    agentCode: "AGE-70649",
    fullName: "Jane Smith",
    guardianName: "John Smith",
    constitution: "Individual",
    dob: "1990-01-01",
    residentialAddress: "123 Main Street, New York",
    email: "jane.smith@example.com",
    password: "password123",
    mobile: "+1234567890",
    alternateContact: "+0987654321",
    pan: "ABCDE1234F",
    occupation: "Software Engineer",
    income: "100000",
    employmentYears: "5",
    qualification: "Bachelor's Degree",
    languages: "English, Spanish",
    reference: "John Doe, +1122334455",
    status: "active",
    branch: "branch1",
    bankName: "Bank of America",
    bankBranch: "New York",
    bankAccount: "123456789",
    computers: "5",
    telephones: "2",
    officeSpace: "500",
    officeType: "owned",
    employees: "10",
  };

  const handleFinish = (values) => {
    console.log("Form submitted with values:", values);
    // TODO: Update agent details via API
    navigate("/agent");
  };

  return (
    <>
      <Layout style={{ overflowX: "hidden", backgroundColor: "transparent" }}>
        <Content
          style={{
            padding: isSmallScreen ? "12px" : "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2
              style={{
                color: "#1677ff",
                fontSize: isSmallScreen ? "18px" : "22px",
              }}
            >
              Edit Agent
            </h2>
            <Button type="default" onClick={() => navigate("/branch")}>
              Back
            </Button>
          </div>
          <Divider style={{ margin: "10px 0" }} />

          <AgentForm
            onFinish={handleFinish}
            initialValues={agent}
            submitText="Update Agent"
          />
        </Content>
      </Layout>
    </>
  );
}
