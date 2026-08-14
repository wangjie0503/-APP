import { useMemo } from 'react'
import { Card, Col, Empty, Progress, Row, Segmented, Statistic } from 'antd'
import dayjs from 'dayjs'
import type { StatisticsPeriod } from '@/types'
import { useAppStore } from '@/stores/useAppStore'

const periodOptions = [
  { label: '日', value: 'day' },
  { label: '周', value: 'week' },
  { label: '月', value: 'month' },
  { label: '年', value: 'year' }
]

function StatisticsPage(): JSX.Element {
  const expenses = useAppStore((state) => state.expenses)
  const currentPeriod = useAppStore((state) => state.currentPeriod)
  const setCurrentPeriod = useAppStore((state) => state.setCurrentPeriod)

  const stats = useMemo(() => {
    const now = dayjs()
    const filtered = expenses.filter((expense) => {
      const d = dayjs(expense.date)
      switch (currentPeriod) {
        case 'day':
          return d.isSame(now, 'day')
        case 'week':
          return d.isSame(now, 'week')
        case 'month':
          return d.isSame(now, 'month')
        case 'year':
          return d.isSame(now, 'year')
      }
    })

    const total = filtered.reduce((sum, e) => sum + e.amount, 0)
    const byCategory = new Map<string, number>()
    for (const e of filtered) {
      byCategory.set(e.categoryLevel1, (byCategory.get(e.categoryLevel1) ?? 0) + e.amount)
    }

    const categorySummaries = [...byCategory.entries()]
      .map(([name, amount]) => ({
        name,
        amount,
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0
      }))
      .sort((a, b) => b.amount - a.amount)

    return { total, count: filtered.length, categorySummaries }
  }, [expenses, currentPeriod])

  return (
    <div>
      <Card title="统计概览" className="page-card">
        <Segmented
          options={periodOptions}
          value={currentPeriod}
          onChange={(value) => setCurrentPeriod(value as StatisticsPeriod)}
          block
          style={{ marginBottom: 24 }}
        />
        <Row gutter={16}>
          <Col span={12}>
            <Card className="stat-card" size="small">
              <Statistic title="支出总额" value={stats.total} precision={2} prefix="¥" />
            </Card>
          </Col>
          <Col span={12}>
            <Card className="stat-card" size="small">
              <Statistic title="支出笔数" value={stats.count} />
            </Card>
          </Col>
        </Row>
      </Card>

      <Card title="一级分类占比" className="page-card" style={{ marginTop: 16 }}>
        {stats.categorySummaries.length === 0 ? (
          <Empty description="本时段暂无支出记录" />
        ) : (
          stats.categorySummaries.map((summary) => (
            <div key={summary.name} style={{ marginBottom: 16 }}>
              <Row justify="space-between" style={{ marginBottom: 4 }}>
                <Col>{summary.name}</Col>
                <Col>
                  ¥{summary.amount.toFixed(2)}（{summary.percentage}%）
                </Col>
              </Row>
              <Progress percent={summary.percentage} showInfo={false} />
            </div>
          ))
        )}
      </Card>
    </div>
  )
}

export default StatisticsPage
