// import React from "react";
// import { Form, Input, Button, Row, Col, Select, Layout } from "antd";
// import LayoutWrapper from "../../layouts/LayoutWrapper";
// import { useMediaQuery } from "react-responsive";

// const { TextArea } = Input;
// const { Content } = Layout;

// const NewAgentPage = () => {
//   const onFinish = (values) => {
//     console.log("Branch Data:", values);
//   };

//   // Detect if screen is <= 320px
//   const isSmallScreen = useMediaQuery({ maxWidth: 320 });

//   return (
//     <LayoutWrapper>
//       <Layout style={{ overflowX: "hidden" }}>
//         <Content
//           style={{
//             padding: isSmallScreen ? "12px" : "24px",
//           }}
//         >
//           <h2 style={{ color: "#1677ff", fontSize: isSmallScreen ? "18px" : "22px" }}>
//             Create New Branch
//           </h2>

//           <Form layout="vertical" onFinish={onFinish}>
//             <Row gutter={isSmallScreen ? 8 : 16}>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Branch Name"
//                   name="name"
//                   rules={[{ required: true }]}
//                 >
//                   <Input placeholder="Enter branch name" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Branch Email"
//                   name="branchEmail"
//                   rules={[{ required: true, type: "email" }]}
//                 >
//                   <Input placeholder="Enter branch email" />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={isSmallScreen ? 8 : 16}>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Manager Name"
//                   name="manager"
//                   rules={[{ required: true }]}
//                 >
//                   <Input placeholder="Enter manager name" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Manager Email"
//                   name="managerEmail"
//                   rules={[{ required: true, type: "email" }]}
//                 >
//                   <Input placeholder="Enter manager email" />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={isSmallScreen ? 8 : 16}>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Password"
//                   name="password"
//                   rules={[{ required: true }]}
//                 >
//                   <Input.Password placeholder="Enter password" />
//                 </Form.Item>
//               </Col>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="City"
//                   name="city"
//                   rules={[{ required: true }]}
//                 >
//                   <Input placeholder="Enter city" />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={isSmallScreen ? 8 : 16}>
//               <Col xs={24} sm={24} md={12}>
//                 <Form.Item
//                   label="Status"
//                   name="status"
//                   rules={[{ required: true }]}
//                 >
//                   <Select placeholder="Select status">
//                     <Select.Option value="active">Active</Select.Option>
//                     <Select.Option value="inactive">Inactive</Select.Option>
//                   </Select>
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Form.Item
//               label="Address"
//               name="address"
//               rules={[{ required: true }]}
//             >
//               <TextArea rows={3} placeholder="Enter full branch address" />
//             </Form.Item>

//             <Form.Item>
//               <Button
//                 type="primary"
//                 htmlType="submit"
//                 block={isSmallScreen} // full width on <=320px
//               >
//                 Create
//               </Button>
//             </Form.Item>
//           </Form>
//         </Content>
//       </Layout>
//     </LayoutWrapper>
//   );
// };

// export default NewAgentPage;


import React from "react";
import { Layout,Divider } from "antd";
import LayoutWrapper from "../../layouts/LayoutWrapper";
import { useMediaQuery } from "react-responsive";
import AgentForm from "../../components/Agent/AgentForm"; // ✅ import your AgentForm

const { Content } = Layout;

const NewAgentPage = () => {
  const onFinish = (values) => {
    console.log("Agent Data:", values);
  };

  // Detect if screen is <= 320px
  const isSmallScreen = useMediaQuery({ maxWidth: 320 });

  return (
    <>
      <Layout style={{ overflowX: "hidden", backgroundColor: "transparent" }}>
        <Content
          style={{
            padding: isSmallScreen ? "12px" : "24px",
          }}
        >
          <h2
            style={{
              color: "#1677ff",
              fontSize: isSmallScreen ? "18px" : "22px",
            }}
          >
            Create New Agent
          </h2>
          <Divider/>
          {/* ✅ Use the AgentForm instead of re-creating form here */}
          <AgentForm onFinish={onFinish} />
        </Content>
      </Layout>
    </>
  );
};

export default NewAgentPage;
