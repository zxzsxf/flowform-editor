import React, { useState } from 'react'
import { Layout, Menu, Button, Space, Typography, Card, Row, Col } from 'antd'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeftOutlined,
  SaveOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  PlusOutlined,
} from '@ant-design/icons'
import './index.scss'

const { Header, Sider, Content } = Layout
const { Title } = Typography

const FlowEditor: React.FC = () => {
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)

  const handleBack = () => {
    navigate('/')
  }

  const handleSave = () => {
    console.log('保存流程')
  }

  const handlePreview = () => {
    console.log('预览流程')
  }

  const handleSettings = () => {
    console.log('打开设置')
  }

  return (
    <Layout className="flow-editor">
      <Header className="editor-header">
        <div className="header-left">
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={handleBack}
            className="back-btn"
          >
            返回
          </Button>
          <Title level={4} className="page-title">
            流程编辑器
          </Title>
        </div>
        <div className="header-right">
          <Space>
            <Button icon={<SaveOutlined />} onClick={handleSave}>
              保存
            </Button>
            <Button
              type="primary"
              icon={<PlayCircleOutlined />}
              onClick={handlePreview}
            >
              预览
            </Button>
            <Button icon={<SettingOutlined />} onClick={handleSettings}>
              设置
            </Button>
          </Space>
        </div>
      </Header>

      <Layout>
        <Sider
          width={280}
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          className="editor-sider"
        >
          <div className="sider-content">
            <div className="component-library">
              <Title level={5}>组件库</Title>
              <div className="component-categories">
                <Card size="small" title="基础组件" className="category-card">
                  <Row gutter={[8, 8]}>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        输入框
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        选择器
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        按钮
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        标签
                      </Button>
                    </Col>
                  </Row>
                </Card>

                <Card size="small" title="布局组件" className="category-card">
                  <Row gutter={[8, 8]}>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        行
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        列
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        卡片
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        分组
                      </Button>
                    </Col>
                  </Row>
                </Card>

                <Card size="small" title="高级组件" className="category-card">
                  <Row gutter={[8, 8]}>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        表格
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        图表
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        上传
                      </Button>
                    </Col>
                    <Col span={12}>
                      <Button size="small" block icon={<PlusOutlined />}>
                        富文本
                      </Button>
                    </Col>
                  </Row>
                </Card>
              </div>
            </div>
          </div>
        </Sider>

        <Content className="editor-content">
          <div className="canvas-container">
            <div className="canvas-header">
              <Title level={5}>设计画布</Title>
              <p>拖拽组件到此处开始设计您的表单流程</p>
            </div>
            <div className="canvas-area">
              <div className="empty-canvas">
                <PlusOutlined className="empty-icon" />
                <p>拖拽组件到此处</p>
              </div>
            </div>
          </div>
        </Content>

        <Sider width={280} className="property-panel">
          <div className="panel-content">
            <Title level={5}>属性面板</Title>
            <div className="property-content">
              <p className="no-selection">请选择一个组件来编辑其属性</p>
            </div>
          </div>
        </Sider>
      </Layout>
    </Layout>
  )
}

export default FlowEditor
