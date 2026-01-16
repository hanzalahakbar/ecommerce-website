import { useState } from 'react'
import { Card, Select } from '../../components/common'
import {
  SalesLineChart,
  OrdersLineChart,
  RevenueBarChart,
  TopProductsChart,
  CategoryPieChart
} from '../../components/features/Charts'
import { salesData, topProducts, revenueByCategory, dashboardStats } from '../../data/mockData'
import { formatCurrency, formatNumber } from '../../utils/helpers'
import {
  HiOutlineTrendingUp,
  HiOutlineTrendingDown,
  HiOutlineCurrencyDollar,
  HiOutlineShoppingCart,
  HiOutlineUsers,
  HiOutlineChartBar
} from 'react-icons/hi'

const Analytics = () => {
  const [dateRange, setDateRange] = useState('7days')

  // Calculate additional stats from sales data
  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0)
  const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0)
  const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0

  const dateRangeOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '90days', label: 'Last 90 Days' },
    { value: '12months', label: 'Last 12 Months' }
  ]

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Analytics</h1>
          <p className="text-secondary-500">Track your business performance and trends</p>
        </div>
        <Select
          options={dateRangeOptions}
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          containerClassName="w-48"
        />
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-500">Total Revenue</p>
              <p className="mt-1 text-2xl font-bold text-secondary-900">{formatCurrency(totalSales)}</p>
            </div>
            <div className="p-3 rounded-lg bg-success-50">
              <HiOutlineCurrencyDollar className="w-6 h-6 text-success-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-success-600">
              <HiOutlineTrendingUp className="w-4 h-4" />
              {dashboardStats.revenueGrowth}%
            </span>
            <span className="text-sm text-secondary-500">vs previous period</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-500">Total Orders</p>
              <p className="mt-1 text-2xl font-bold text-secondary-900">{formatNumber(totalOrders)}</p>
            </div>
            <div className="p-3 rounded-lg bg-primary-50">
              <HiOutlineShoppingCart className="w-6 h-6 text-primary-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-success-600">
              <HiOutlineTrendingUp className="w-4 h-4" />
              {dashboardStats.ordersGrowth}%
            </span>
            <span className="text-sm text-secondary-500">vs previous period</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-500">Avg. Order Value</p>
              <p className="mt-1 text-2xl font-bold text-secondary-900">{formatCurrency(avgOrderValue)}</p>
            </div>
            <div className="p-3 rounded-lg bg-warning-50">
              <HiOutlineChartBar className="w-6 h-6 text-warning-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-success-600">
              <HiOutlineTrendingUp className="w-4 h-4" />
              5.2%
            </span>
            <span className="text-sm text-secondary-500">vs previous period</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-secondary-500">Conversion Rate</p>
              <p className="mt-1 text-2xl font-bold text-secondary-900">3.24%</p>
            </div>
            <div className="p-3 rounded-lg bg-secondary-100">
              <HiOutlineUsers className="w-6 h-6 text-secondary-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm font-medium text-danger-600">
              <HiOutlineTrendingDown className="w-4 h-4" />
              0.8%
            </span>
            <span className="text-sm text-secondary-500">vs previous period</span>
          </div>
        </Card>
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <Card.Header>
            <Card.Title>Sales Trend</Card.Title>
            <Card.Description>Daily sales over the selected period</Card.Description>
          </Card.Header>
          <Card.Content>
            <SalesLineChart data={salesData} height={300} />
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Order Trend</Card.Title>
            <Card.Description>Daily orders over the selected period</Card.Description>
          </Card.Header>
          <Card.Content>
            <OrdersLineChart data={salesData} height={300} />
          </Card.Content>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <Card.Header>
            <Card.Title>Top Selling Products</Card.Title>
            <Card.Description>Products ranked by units sold</Card.Description>
          </Card.Header>
          <Card.Content>
            <TopProductsChart data={topProducts} height={300} />
          </Card.Content>
        </Card>

        <Card>
          <Card.Header>
            <Card.Title>Revenue by Category</Card.Title>
            <Card.Description>Sales distribution across categories</Card.Description>
          </Card.Header>
          <Card.Content>
            <CategoryPieChart data={revenueByCategory} height={300} />
          </Card.Content>
          <Card.Footer>
            <div className="space-y-2">
              {revenueByCategory.slice(0, 3).map((cat, index) => (
                <div key={cat.category} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'][index] }}
                    />
                    <span className="text-secondary-600">{cat.category}</span>
                  </div>
                  <span className="font-medium">{cat.percentage}%</span>
                </div>
              ))}
            </div>
          </Card.Footer>
        </Card>
      </div>

      {/* Revenue by Category Bar Chart */}
      <Card>
        <Card.Header>
          <Card.Title>Revenue by Category</Card.Title>
          <Card.Description>Compare revenue across product categories</Card.Description>
        </Card.Header>
        <Card.Content>
          <RevenueBarChart data={revenueByCategory} height={300} />
        </Card.Content>
      </Card>

      {/* Top products table */}
      <Card>
        <Card.Header>
          <Card.Title>Best Performing Products</Card.Title>
          <Card.Description>Products generating the most revenue</Card.Description>
        </Card.Header>
        <Card.Content>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-secondary-200">
                  <th className="text-left py-3 text-sm font-medium text-secondary-500">Rank</th>
                  <th className="text-left py-3 text-sm font-medium text-secondary-500">Product</th>
                  <th className="text-right py-3 text-sm font-medium text-secondary-500">Units Sold</th>
                  <th className="text-right py-3 text-sm font-medium text-secondary-500">Revenue</th>
                  <th className="text-right py-3 text-sm font-medium text-secondary-500">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => {
                  const totalRevenue = topProducts.reduce((sum, p) => sum + p.revenue, 0)
                  const percentage = ((product.revenue / totalRevenue) * 100).toFixed(1)
                  return (
                    <tr key={product.id} className="border-b border-secondary-100">
                      <td className="py-3">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-700 text-sm font-medium">
                          {index + 1}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className="font-medium text-secondary-900">{product.name}</span>
                      </td>
                      <td className="py-3 text-right">
                        <span className="text-secondary-600">{formatNumber(product.sales)}</span>
                      </td>
                      <td className="py-3 text-right">
                        <span className="font-medium text-secondary-900">{formatCurrency(product.revenue)}</span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-secondary-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary-500 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-secondary-500 w-12">{percentage}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card.Content>
      </Card>
    </div>
  )
}

export default Analytics
