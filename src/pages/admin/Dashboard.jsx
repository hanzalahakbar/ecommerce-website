import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiOutlineCurrencyDollar,
  HiOutlineShoppingCart,
  HiOutlineTrendingUp,
  HiOutlineExclamation,
  HiOutlineEye,
  HiOutlineArrowRight
} from 'react-icons/hi'
import { Card, Table, Badge } from '../../components/common'
import StatsCard from '../../components/features/StatsCard'
import { SalesOrdersChart } from '../../components/features/Charts'
import { dashboardStats, salesData, orders, products } from '../../data/mockData'
import { formatCurrency, formatDateTime, formatStatus, getStatusColor } from '../../utils/helpers'

const Dashboard = () => {
  const recentOrders = orders.slice(0, 5)
  const lowStockProducts = products.filter(p => p.stock <= p.lowStockThreshold && p.stock > 0)

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary-900">Dashboard</h1>
          <p className="text-secondary-500">Welcome back! Here's what's happening with your store.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="px-4 py-2 text-sm bg-white border border-secondary-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>This year</option>
          </select>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Sales"
          value={formatCurrency(dashboardStats.totalSales)}
          icon={HiOutlineCurrencyDollar}
          change={dashboardStats.salesGrowth}
          changeType="increase"
          iconColor="primary"
        />
        <StatsCard
          title="Total Orders"
          value={dashboardStats.totalOrders}
          icon={HiOutlineShoppingCart}
          change={dashboardStats.ordersGrowth}
          changeType="increase"
          iconColor="success"
        />
        <StatsCard
          title="Revenue"
          value={formatCurrency(dashboardStats.totalRevenue)}
          icon={HiOutlineTrendingUp}
          change={dashboardStats.revenueGrowth}
          changeType="increase"
          iconColor="accent"
        />
        <StatsCard
          title="Low Stock Items"
          value={dashboardStats.lowStockItems}
          icon={HiOutlineExclamation}
          iconColor="warning"
          className={dashboardStats.lowStockItems > 0 ? 'ring-2 ring-warning-200' : ''}
        />
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales chart */}
        <Card className="lg:col-span-2">
          <Card.Header>
            <Card.Title>Sales Overview</Card.Title>
            <Card.Description>Daily sales and orders for the last 7 days</Card.Description>
          </Card.Header>
          <Card.Content>
            <SalesOrdersChart data={salesData} height={300} />
          </Card.Content>
        </Card>

        {/* Low stock alerts */}
        <Card>
          <Card.Header className="flex items-center justify-between">
            <div>
              <Card.Title>Low Stock Alerts</Card.Title>
              <Card.Description>{lowStockProducts.length} items need attention</Card.Description>
            </div>
          </Card.Header>
          <Card.Content>
            <div className="space-y-3">
              {lowStockProducts.slice(0, 4).map((product) => (
                <div key={product.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary-50 transition-colors">
                  <img
                    src={product.images[0]?.url}
                    alt={product.name}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-secondary-900 truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-secondary-500">SKU: {product.sku}</p>
                  </div>
                  <Badge variant={product.stock === 0 ? 'danger' : 'warning'} size="sm">
                    {product.stock} left
                  </Badge>
                </div>
              ))}
            </div>
            {lowStockProducts.length > 4 && (
              <Link
                to="/admin/inventory?status=low"
                className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 p-2 rounded-xl hover:bg-primary-50 transition-colors"
              >
                View all low stock items
                <HiOutlineArrowRight className="w-4 h-4" />
              </Link>
            )}
          </Card.Content>
        </Card>
      </div>

      {/* Recent orders */}
      <Card>
        <Card.Header className="flex items-center justify-between">
          <div>
            <Card.Title>Recent Orders</Card.Title>
            <Card.Description>Latest orders from your customers</Card.Description>
          </div>
          <Link
            to="/admin/orders"
            className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1 px-4 py-2 rounded-xl hover:bg-primary-50 transition-colors"
          >
            View all
            <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </Card.Header>
        <Card.Content>
          <Table>
            <Table.Header>
              <Table.Row>
                <Table.Head>Order</Table.Head>
                <Table.Head>Customer</Table.Head>
                <Table.Head>Date</Table.Head>
                <Table.Head>Status</Table.Head>
                <Table.Head align="right">Amount</Table.Head>
                <Table.Head align="center">Action</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {recentOrders.map((order) => (
                <Table.Row key={order.id}>
                  <Table.Cell>
                    <span className="font-semibold text-primary-600">{order.orderNumber}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                        <span className="text-white text-sm font-semibold">
                          {order.user.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-secondary-900">{order.user.name}</p>
                        <p className="text-xs text-secondary-500">{order.user.email}</p>
                      </div>
                    </div>
                  </Table.Cell>
                  <Table.Cell>
                    <span className="text-secondary-500">{formatDateTime(order.createdAt)}</span>
                  </Table.Cell>
                  <Table.Cell>
                    <Badge className={getStatusColor(order.status)} size="sm">
                      {formatStatus(order.status)}
                    </Badge>
                  </Table.Cell>
                  <Table.Cell align="right">
                    <span className="font-semibold">{formatCurrency(order.totalAmount)}</span>
                  </Table.Cell>
                  <Table.Cell align="center">
                    <Link
                      to={`/admin/orders?view=${order.id}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
                    >
                      <HiOutlineEye className="w-4 h-4" />
                      View
                    </Link>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        </Card.Content>
      </Card>
    </div>
  )
}

export default Dashboard
