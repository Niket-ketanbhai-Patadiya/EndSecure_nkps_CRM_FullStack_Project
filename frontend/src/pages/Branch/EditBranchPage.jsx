import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Button } from "antd";
import BranchForm from "../../components/Branch/BranchForm";
import { useMediaQuery } from "react-responsive";
import { Layout } from "antd";

export default function EditBranchPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { Content } = Layout;
  const isSmallScreen = useMediaQuery({ maxWidth: 320 });

  // TODO: fetch branch details by id from API
  const branch = {
    id,
    name: "Head Office",
    branchEmail: "headoffice@example.com",
    city: "Mumbai",
    address: "MG Road",
    manager: "John Doe",
    managerEmail: "john@example.com",
  };

  const handleUpdate = (values) => {
    console.log("Updating branch:", values);
    // TODO: call API to update branch
    navigate("/branches"); // redirect back after update
  };

  return (
    <Layout style={{ overflowX: "hidden", backgroundColor: "transparent" }}>
      <Content
        style={{
          padding: isSmallScreen ? "12px" : "24px",
        }}
      >
        <div 
        style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            marginBottom: "16px"
        }}>
          <h2
            style={{
              color: "#1677ff",
              fontSize: isSmallScreen ? "18px" : "22px",
            }}
          >
            Edit Branch
          </h2>

          <Button type="default" onClick={() => navigate("/branch")}>
            Back
          </Button>
        </div>
        <BranchForm
          initialValues={branch}
          onSubmit={handleUpdate}
          submitText="Update Branch"
        />
      </Content>
    </Layout>
  );
}
