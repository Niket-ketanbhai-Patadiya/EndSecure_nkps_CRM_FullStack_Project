import React from "react";
import { useParams,useNavigate } from "react-router-dom";
import { Card, Descriptions, Button } from "antd";

export default function ViewBranchPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // TODO: fetch branch details from API using id
  const branch = {
    id,
    name: "Head Office",
    branchEmail: "headoffice@example.com",
    city: "Mumbai",
    address: "MG Road",
    manager: "John Doe",
    managerEmail: "john@example.com",
  };

  return (
    <Card title="Branch Details" 
    style={{ maxWidth: 700, margin: "20px auto" }}  
    extra={
      <Button color="default" variant="outlined"  onClick={() => navigate("/branch")}>
            Back
       </Button>
    }
    >
      <Descriptions bordered column={1}>
        <Descriptions.Item label="Branch Name">{branch.name}</Descriptions.Item>
        <Descriptions.Item label="Branch Email">{branch.branchEmail}</Descriptions.Item>
        <Descriptions.Item label="City">{branch.city}</Descriptions.Item>
        <Descriptions.Item label="Address">{branch.address}</Descriptions.Item>
        <Descriptions.Item label="Manager Name">{branch.manager}</Descriptions.Item>
        <Descriptions.Item label="Manager Email">{branch.managerEmail}</Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
