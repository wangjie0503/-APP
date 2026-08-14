import { useMemo, useState } from 'react'
import { Button, Card, DatePicker, Form, Input, InputNumber, Select, message } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { getCategoryByName, getLevel1Categories, getLevel2Categories } from '@/constants/categories'
import type { ExpenseInput } from '@/types'
import { useAppStore } from '@/stores/useAppStore'

const { TextArea } = Input

interface FormValues {
  amount: number
  categoryLevel1: string
  categoryLevel2: string
  date: Dayjs
  note?: string
}

function AddExpensePage(): JSX.Element {
  const [form] = Form.useForm<FormValues>()
  const addExpense = useAppStore((state) => state.addExpense)
  const [submitting, setSubmitting] = useState(false)

  const level1Categories = useMemo(() => getLevel1Categories(), [])

  const [level2Options, setLevel2Options] = useState<{ value: string; label: string }[]>(() => {
    const first = level1Categories[0]
    return first ? getLevel2Categories(first.id).map((c) => ({ value: c.name, label: c.name })) : []
  })

  const handleLevel1Change = (value: string): void => {
    const parent = getCategoryByName(value)
    const children = parent ? getLevel2Categories(parent.id) : []
    setLevel2Options(children.map((c) => ({ value: c.name, label: c.name })))
    form.setFieldValue('categoryLevel2', children[0]?.name)
  }

  const handleSubmit = async (): Promise<void> => {
    let values: FormValues
    try {
      values = await form.validateFields()
    } catch {
      return
    }
    setSubmitting(true)
    try {
      const input: ExpenseInput = {
        amount: values.amount,
        categoryLevel1: values.categoryLevel1,
        categoryLevel2: values.categoryLevel2,
        date: values.date.toISOString(),
        note: values.note?.trim() ?? ''
      }
      await addExpense(input)
      message.success('已记一笔支出')
      form.resetFields()
    } catch {
      message.error('保存失败，请重试')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card title="记一笔" className="page-card" style={{ maxWidth: 520 }}>
      <Form form={form} layout="vertical" initialValues={{ date: dayjs() }} onFinish={handleSubmit}>
        <Form.Item name="amount" label="金额（元）" rules={[{ required: true, message: '请输入金额' }]}>
          <InputNumber min={0.01} precision={2} prefix="¥" placeholder="0.00" style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="categoryLevel1"
          label="一级分类"
          rules={[{ required: true, message: '请选择一级分类' }]}
        >
          <Select
            options={level1Categories.map((c) => ({ value: c.name, label: c.name }))}
            onChange={handleLevel1Change}
            placeholder="请选择"
          />
        </Form.Item>

        <Form.Item
          name="categoryLevel2"
          label="二级分类"
          rules={[{ required: true, message: '请选择二级分类' }]}
        >
          <Select options={level2Options} placeholder="请选择" />
        </Form.Item>

        <Form.Item name="date" label="日期时间" rules={[{ required: true, message: '请选择日期时间' }]}>
          <DatePicker showTime style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="note" label="备注">
          <TextArea rows={2} maxLength={200} placeholder="选填，最多 200 字" />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button type="primary" htmlType="submit" loading={submitting} block>
            保存
          </Button>
        </Form.Item>
      </Form>
    </Card>
  )
}

export default AddExpensePage
