import React from 'react'
import { Button, Card, Row, Col, Typography, Space } from 'antd'
import { useNavigate } from 'react-router-dom'
import { PlusOutlined, EditOutlined, SettingOutlined } from '@ant-design/icons'
import './index.scss'

const { Title, Paragraph } = Typography

const HomePage: React.FC = () => {
  const navigate = useNavigate()

  const handleCreateFlow = () => {
    navigate('/editor')
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <Title level={1}>Flow Form Editor</Title>
        <Paragraph>
          专业的表单流程编辑器，支持拖拽式设计，快速构建复杂的表单流程
        </Paragraph>
      </div>

      <div className="home-content">
        <Row gutter={[24, 24]} justify="center">
          <Col xs={24} sm={12} md={8} lg={6}>
            <Card
              hoverable
              className="feature-card"
              onClick={handleCreateFlow}
            >
              <div className="card-icon">
                <PlusOutlined />
              </div>
              <Title level={4}>创建新流程</Title>
              <Paragraph>
                从零开始创建一个新的表单流程，支持多种组件和布局
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="feature-card">
              <div className="card-icon">
                <EditOutlined />
              </div>
              <Title level={4}>编辑现有流程</Title>
              <Paragraph>
                修改和优化已有的表单流程，支持版本管理和历史记录
              </Paragraph>
            </Card>
          </Col>

          <Col xs={24} sm={12} md={8} lg={6}>
            <Card hoverable className="feature-card">
              <div className="card-icon">
                <SettingOutlined />
              </div>
              <Title level={4}>流程管理</Title>
              <Paragraph>
                管理所有表单流程，支持分类、搜索和批量操作
              </Paragraph>
            </Card>
          </Col>
        </Row>

        <div className="quick-actions">
          <Space size="large">
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={handleCreateFlow}
            >
              立即开始
            </Button>
            <Button size="large" icon={<SettingOutlined />}>
              了解更多
            </Button>
          </Space>
        </div>
      </div>
    </div>
  )
}

export default HomePage
