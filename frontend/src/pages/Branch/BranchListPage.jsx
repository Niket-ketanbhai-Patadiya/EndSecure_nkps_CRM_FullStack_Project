import React, { useState } from "react";
import { Button, Input, Grid } from "antd";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "../../layouts/LayoutWrapper";
import { PlusOutlined, BranchesOutlined } from "@ant-design/icons";
import BranchTable from "../../components/Branch/BranchTable";

const { useBreakpoint } = Grid;

const BranchListPage = () => {
  const navigate = useNavigate();
  const screens = useBreakpoint();

  const originalData = [   // 🔹 CHANGED: keep original data separate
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
    {
      id: 3,
      name: "Endsecure Phase - 3",
      branchEmail: "endsecure3@gmail.com",
      city: "Vavdi, Rajkot",
      address: "123 Vavdi Main Road, Rajkot",
      manager: "Savya",
      managerEmail: "savya@gmail.com",
    },
  ];

  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(originalData); // 🔹 CHANGED

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (!value) {
      setFilteredData(originalData); // 🔹 CHANGED: reset when empty
    } else {
      const filtered = originalData.filter((branch) =>
        branch.name.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredData(filtered);
    }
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
          <BranchesOutlined style={{ marginRight: 8 }} />
          Branch List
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
            placeholder="Search by branch name"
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
            onClick={() => navigate("/branch/new")}
            block={screens.xs}
          >
            New Branch
          </Button>
        </div>
      </div>

      {/* ✅ Use BranchTable instead of redefining Table */}
      <BranchTable data={filteredData} />
    </>
  );
};

export default BranchListPage;
