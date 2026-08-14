import { Card, Tree } from 'antd'
import { FolderOutlined, TagsOutlined } from '@ant-design/icons'
import { getLevel1Categories, getLevel2Categories } from '@/constants/categories'

function CategoriesPage(): JSX.Element {
  const treeData = getLevel1Categories().map((level1) => ({
    title: level1.name,
    key: level1.id,
    icon: <FolderOutlined />,
    children: getLevel2Categories(level1.id).map((level2) => ({
      title: level2.name,
      key: level2.id,
      icon: <TagsOutlined />
    }))
  }))

  return (
    <Card title="分类管理" className="page-card">
      <p style={{ color: '#666', marginBottom: 16 }}>
        以下为系统预设的两级分类体系，MVP 阶段暂不支持自定义。
      </p>
      <Tree className="category-tree" treeData={treeData} defaultExpandAll showIcon />
    </Card>
  )
}

export default CategoriesPage
