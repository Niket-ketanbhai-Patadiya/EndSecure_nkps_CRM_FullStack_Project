import React, { useState } from "react";
import { Button, Input, Grid } from "antd";
import { useNavigate } from "react-router-dom";
import LayoutWrapper from "../../layouts/LayoutWrapper";
import { PlusOutlined, UserOutlined } from "@ant-design/icons";
import ClientTable from "../../components/Client/ClientTable";

const { useBreakpoint } = Grid;

const ClientListPage = () => {
    const navigate = useNavigate();
    const screens = useBreakpoint();

    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState([
        {
            id: 1,
            name: "John Doe",
            email: "john.doe@example.com",
            phone: "123-456-7890",
            city: "New York",
            address: "456 Elm St, New York",
        },
        {
            id: 2,
            name: "Jane Smith",
            email: "jane.smith@example.com",
            phone: "987-654-3210",
            city: "Los Angeles",
            address: "789 Pine St, Los Angeles",
        },
    ]);

    const originalData = [...filteredData];

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearchText(value);
        const filtered = originalData.filter((client) =>
            client.name.toLowerCase().includes(value.toLowerCase())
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
                    <UserOutlined style={{ marginRight: 8 }} />
                    Client List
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
                        placeholder="Search by client name"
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
                        onClick={() => navigate("/client/new")}
                        block={screens.xs}
                    >
                        Add Client
                    </Button>
                </div>
            </div>

            {/* ✅ Use ClientTable instead of redefining Table */}
            <ClientTable data={filteredData} />
        </>
    );
};

export default ClientListPage;
