import React, { useState } from "react";
import { Button, Input, Grid } from "antd";
import { useNavigate } from "react-router-dom";
import { PlusOutlined, SolutionOutlined } from "@ant-design/icons";
import AgentTable from "../../components/Agent/AgentTable";

const { useBreakpoint } = Grid;

const AgentListPage = () => {
  const navigate = useNavigate();
  const screens = useBreakpoint();

  // ✅ Keep original data separate
  const [originalData] = useState([
    {
      id: 1,
      name: "Endsecure Phase - 1",
      branchEmail: "rajkot@vepl.com",
      city: "Rajkot",
      address: "123 Main St, Rajkot",
      manager: "Vivek",
      managerEmail: "vivek@gmail.com",
    },
    {
      id: 2,
      name: "Endsecure Phase - 2",
      branchEmail: "endsecure@gmail.com",
      city: "Rajkot",
      address: "123 Main Metro Station, Rajkot",
      manager: "Bhavya",
      managerEmail: "bhavya@gmail.com",
    },
  ]);

  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(originalData); // ✅ start with full list

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (!value) {
      // ✅ if search box is cleared, reset full list
      setFilteredData(originalData);
      return;
    }

    const filtered = originalData.filter((agent) =>
      agent.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <>
      {/* Header section */}
      <div
        style={{
          display: "flex",
          flexDirection: screens.xs ? "column" : "row",
          justifyContent: "space-between",
          alignItems: screens.xs ? "flex-start" : "center",
          gap: 12,
          marginBottom: 16,
        }}
      >
        {/* Title */}
        <h2
          style={{
            color: "#1677ff",
            margin: 0,
            display: "flex",
            alignItems: "center",
            fontSize: screens.xs ? "18px" : "20px",
          }}
        >
          <SolutionOutlined style={{ marginRight: 8 }} />
          Agent List
        </h2>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            flexDirection: screens.xs ? "column" : "row",
            alignItems: screens.xs ? "stretch" : "center",
            gap: 8,
            width: screens.xs ? "100%" : "auto",
          }}
        >
          <Input.Search
            placeholder="Search by agent name"
            value={searchText}
            onChange={handleSearch}
            allowClear
            style={{
              width: screens.xs ? "100%" : 250,
            }}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/agent/new")}
            block={screens.xs}
          >
            New Agent
          </Button>
        </div>
      </div>

      {/* ✅ AgentTable with filteredData */}
      <AgentTable data={filteredData} />
    </>
  );
};

export default AgentListPage;
