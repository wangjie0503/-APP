import { useMemo } from 'react'
import { Button, Card, Empty, List, Popconfirm, Tag, Typography, message } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useAppStore } from '@/stores/useAppStore'

const { Text } = Typography

function ExpenseListPage(): JSX.Element {
  const expenses = useAppStore((state) => state.expenses)
  const deleteExpense = useAppStore((state) => state.deleteExpense)

  const sortedExpenses = useMemo(
    () => [...expenses].sort((a, b) => dayjs(b.date).valueOf() - dayjs(a.date).valueOf()),
    [expenses]
  )

  const handleDelete = async (id: string): Promise<void> => {
    try {
      await deleteExpense(id)
      message.success('已删除')
    } catch {
      message.error('删除失败，请重试')
    }
  }

  return (
    <Card title="支出列表" className="page-card">
      {sortedExpenses.length === 0 ? (
        <Empty description="还没有支出记录，点击上方「记一笔」开始记账吧" />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={sortedExpenses}
          renderItem={(expense) => (
            <List.Item
              actions={[
                <Popconfirm
                  key="delete"
                  title="确定删除这条记录吗？"
                  description="删除后无法恢复"
                  onConfirm={() => handleDelete(expense.id)}
                >
                  <Button type="text" danger size="small" icon={<DeleteOutlined />}>
                    删除
                  </Button>
                </Popconfirm>
              ]}
            >
              <List.Item.Meta
                title={
                  <span>
                    <Text strong style={{ fontSize: 16 }}>
                      ¥{expense.amount.toFixed(2)}
                    </Text>
                    <Tag color="blue" style={{ marginLeft: 8 }}>
                      {expense.categoryLevel1} / {expense.categoryLevel2}
                    </Tag>
                  </span>
                }
                description={dayjs(expense.date).format('YYYY年M月D日 HH:mm')}
              />
              {expense.note ? <Text type="secondary">{expense.note}</Text> : null}
            </List.Item>
          )}
        />
      )}
    </Card>
  )
}

export default ExpenseListPage
