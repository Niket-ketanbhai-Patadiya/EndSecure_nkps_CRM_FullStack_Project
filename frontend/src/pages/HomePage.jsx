// src/pages/HomePage.jsx
import React from "react";
import { Card, Row, Col, Statistic } from "antd";
import {
  PieChartOutlined,
  BranchesOutlined,
  SolutionOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import LayoutWrapper from "../layouts/LayoutWrapper";

const HomePage = () => {
  return (
  
      <div style={{ padding: "24px" }}>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Total Branches"
                value={12}
                prefix={<BranchesOutlined />}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Active Agents"
                value={45}
                prefix={<SolutionOutlined />}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Clients"
                value={220}
                prefix={<IdcardOutlined />}
              />
            </Card>
          </Col>

          <Col xs={24} sm={12} md={6}>
            <Card bordered={false}>
              <Statistic
                title="Reports"
                value={18}
                prefix={<PieChartOutlined />}
              />
            </Card>
          </Col>
        </Row>
      </div>
  
  );
};

export default HomePage;
