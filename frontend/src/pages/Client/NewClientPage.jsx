import React from "react";
import { Layout } from "antd";
import LayoutWrapper from "../../layouts/LayoutWrapper";
import { useMediaQuery } from "react-responsive";
import ClientForm from './../../components/Client/ClientForm';

const { Content } = Layout;

const NewClientPage = () => {
    const isSmallScreen = useMediaQuery({ maxWidth: 320 });

    const onFinish = (values) => {
        console.log("Client Data:", values);
    };

    return (
        <Layout style={{ overflowX: "hidden" }}>
            <Content
                style={{
                    padding: isSmallScreen ? "12px" : "24px",
                }}
            >
                {/* Reuse ClientForm */}
                <ClientForm onFinish={onFinish} loading={false} />
            </Content>
        </Layout>
    );
};

export default NewClientPage;
