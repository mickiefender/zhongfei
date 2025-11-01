"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function SellerAnalyticsPage() {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dateRange, setDateRange] = useState("30days")

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`http://localhost:8080/api/seller/analytics?range=${dateRange}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) {
          setAnalytics(await response.json())
        }
      } catch (error) {
        console.error("Error fetching analytics:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchAnalytics()
  }, [dateRange])

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">Loading...</div>
      </>
    )
  }

  const salesData = [
    { date: "Jan 1", sales: 400, orders: 24 },
    { date: "Jan 8", sales: 300, orders: 13 },
    { date: "Jan 15", sales: 200, orders: 9 },
    { date: "Jan 22", sales: 278, orders: 39 },
    { date: "Jan 29", sales: 189, orders: 23 },
  ]

  const productPerformance = [
    { name: "Power Drill", sales: 4000, revenue: 24000 },
    { name: "Tool Set", sales: 3000, revenue: 18000 },
    { name: "Hammer", sales: 2000, revenue: 9600 },
    { name: "Saw", sales: 2780, revenue: 13900 },
  ]

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Sales Analytics</h1>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="1year">Last Year</option>
            </select>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-2">Total Revenue</p>
              <p className="text-3xl font-bold text-green-600">$45,230</p>
              <p className="text-green-600 text-sm mt-2">+12.5% from last period</p>
            </Card>
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-2">Total Orders</p>
              <p className="text-3xl font-bold">1,234</p>
              <p className="text-green-600 text-sm mt-2">+8.2% from last period</p>
            </Card>
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-2">Avg Order Value</p>
              <p className="text-3xl font-bold">$36.67</p>
              <p className="text-green-600 text-sm mt-2">+3.1% from last period</p>
            </Card>
            <Card className="p-6">
              <p className="text-gray-600 text-sm mb-2">Conversion Rate</p>
              <p className="text-3xl font-bold">3.24%</p>
              <p className="text-green-600 text-sm mt-2">+0.5% from last period</p>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Sales Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="sales" stroke="#16a34a" />
                  <Line type="monotone" dataKey="orders" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Product Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={productPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" fill="#16a34a" />
                  <Bar dataKey="revenue" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* Top Products */}
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Top Selling Products</h3>
            <div className="space-y-4">
              {productPerformance.map((product, index) => (
                <div key={index} className="flex justify-between items-center pb-4 border-b last:border-b-0">
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-sm text-gray-600">{product.sales} units sold</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-600">${product.revenue}</p>
                    <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                      <div
                        className="h-full bg-green-600 rounded-full"
                        style={{ width: `${(product.sales / 4000) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </main>
    </>
  )
}
