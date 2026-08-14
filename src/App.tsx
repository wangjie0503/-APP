import { useEffect, useState } from 'react'
import { Layout, Menu, Typography } from 'antd'
import {
  PlusCircleOutlined,
  UnorderedListOutlined,
  AppstoreOutlined,
  PieChartOutlined
} from '@ant-design/icons'
import AddExpensePage from './pages/AddExpensePage'
import ExpenseListPage from './pages/ExpenseListPage'
import CategoriesPage from './pages/CategoriesPage'
import StatisticsPage from './pages/StatisticsPage'
import { useAppStore } from './stores/useAppStore'

const { Header, Content } = Layout
const { Title } = Typography

type PageKey = 'add' | 'list' | 'categories' | 'statistics'

const menuItems = [
  { key: 'add', icon: <PlusCircleOutlined />, label: '记一笔' },
  { key: 'list', icon: <UnorderedListOutlined />, label: '支出列表' },
  { key: 'categories', icon: <AppstoreOutlined />, label: '分类管理' },
  { key: 'statistics', icon: <PieChartOutlined />, label: '统计概览' }
]

function App(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<PageKey>('add')
  const fetchExpenses = useAppStore((state) => state.fetchExpenses)

  useEffect(() => {
    fetchExpenses().catch((err) => console.error('Failed to fetch expenses:', err))
  }, [fetchExpenses])

  const renderPage = () => {
    switch (currentPage) {
      case 'add':
        return <AddExpensePage />
      case 'list':
        return <ExpenseListPage />
      case 'categories':
        return <CategoriesPage />
      case 'statistics':
        return <StatisticsPage />
      default:
        return <AddExpensePage />
    }
  }

  return (
    <Layout className="app-container">
      <Header className="app-header">
        <Title level={4} className="app-title">
          个人记账
        </Title>
        <Menu
          theme="light"
          mode="horizontal"
          selectedKeys={[currentPage]}
          items={menuItems}
          onClick={({ key }) => setCurrentPage(key as PageKey)}
          style={{ flex: 1, borderBottom: 'none' }}
        />
      </Header>
      <Content className="app-content">{renderPage()}</Content>
    </Layout>
  )
}

export default App
