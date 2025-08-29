import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button } from "antd";

export default function ViewAgentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock data (replace with API call later)
  const agent = {
    id,
    agentCode: "AGE-70649",
    fullName: "Uta Holcomb",
    guardianName: "Sopoline Riley",
    dob: "6/4/2025",
    residentialAddress: "Atque molestias laud",
    email: "tyxebyto@mailinator.com",
    mobile: "453",
    alternateContact: "",
    pan: "",
    occupation: "Eius explicabo Sit",
    income: "540",
    employmentYears: "1996",
    qualification: "Rerum quaerat veriam",
    languages: "Voluptas aliquid par",
    reference: "Laboris et soluta du",
    status: "active",
    branch: "Officiis harum minim",
    bankName: "Damian Mcleod",
    bankBranch: "",
    bankAccount: "840",
    computers: "",
    telephones: "",
    officeSpace: "sq.ft",
    officeType: "Rented",
    employees: "678",
  };

  return (
    <div style={{ margin: "20px auto" }}>
      {/* Agent Details Section */}
      <Card
        title="Agent Details"
        extra={
          <Button onClick={() => navigate("/agent")} type="default">
            Back
          </Button>
        }
        style={{ marginBottom: "20px" }}
      >
        <div style={{ display: "flex", gap: "15px" }}>
          {/* Left: Image Placeholder */}
          <div style={{ flex: "0 0 100px" }}>
            <img
              src="../assets/avatar-01.jpg"
              alt="Agent"
              style={{ width: "100px", height: "100px", objectFit: "cover" }}
            />
          </div>

          {/* Right: Info */}
          <div style={{ flex: 1 }}>
            <p>
              <b>Full Name:</b> {agent.fullName}
            </p>
            <p>
              <b>Father/Husband Name:</b> {agent.guardianName}
            </p>
            <p>
              <b>DOB:</b> {agent.dob}
            </p>
            <p>
              <b>Mobile:</b> {agent.mobile}
            </p>
            <p>
              <b>Email:</b> {agent.email}
            </p>
            <p>
              <b>Address:</b> {agent.residentialAddress}
            </p>
            <p>
              <b>Occupation:</b> {agent.occupation}
            </p>
            <p>
              <b>Income:</b> {agent.income}
            </p>
            <p>
              <b>Years in Employment:</b> {agent.employmentYears}
            </p>
            <p>
              <b>Qualification:</b> {agent.qualification}
            </p>
            <p>
              <b>Languages:</b> {agent.languages}
            </p>
            <p>
              <b>Reference:</b> {agent.reference}
            </p>
            <p>
              <b>Status:</b> {agent.status}
            </p>
          </div>
        </div>
      </Card>

      {/* Business Information Section */}
      <Card title="Business Information">
        <p>
          <b>Bank:</b> {agent.bankName}
        </p>
        <p>
          <b>Account No:</b> {agent.bankAccount}
        </p>
        <p>
          <b>Branch:</b> {agent.branch}
        </p>
        <p>
          <b>Business Address:</b> {agent.residentialAddress}
        </p>
        <p>
          <b>Office Space:</b> {agent.officeSpace}
        </p>
        <p>
          <b>Employees:</b> {agent.employees}
        </p>
        <p>
          <b>Telephone Lines:</b> {agent.telephones}
        </p>
        <p>
          <b>Computers:</b> {agent.computers}
        </p>
        <p>
          <b>Owned/Rented:</b> {agent.officeType}
        </p>
      </Card>
    </div>
  );
}
