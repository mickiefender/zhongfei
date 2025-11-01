"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, BarChart3, Package, ShoppingCart, Users, Settings, LogOut, Menu, X } from "lucide-react"

export default function SellerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stats = [
    { label: "Total Sales", value: "$12,450", change: "+12.5%", icon: ShoppingCart },
    { label: "Products", value: "24", change: "+3", icon: Package },
    { label: "Orders", value: "156", change: "+8", icon: BarChart3 },
    { label: "Customers", value: "342", change: "+45", icon: Users },
  ]

  const recentOrders = [
    { id: 1, customer: "John Doe", product: "Power Drill", amount: "$89.99", status: "Delivered" },
    { id: 2, customer: "Jane Smith", product: "Tool Set", amount: "$129.99", status: "Processing" },
    { id: 3, customer: "Bob Johnson", product: "Hammer Set", amount: "$24.99", status: "Shipped" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">Z</span>
              </div>
              <span className="font-bold text-primary hidden sm:inline">Zhongfei Seller</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="w-64 bg-white border-r border-border p-6 hidden md:block">
            <nav className="space-y-4">
              <Link
                href="/seller/dashboard"
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/10 text-primary font-semibold"
              >
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <Link
                href="/seller/products"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <Package className="w-5 h-5" />
                Products
              </Link>
              <Link
                href="/seller/orders"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <ShoppingCart className="w-5 h-5" />
                Orders
              </Link>
              <Link
                href="/seller/customers"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <Users className="w-5 h-5" />
                Customers
              </Link>
              <Link
                href="/seller/settings"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <Settings className="w-5 h-5" />
                Settings
              </Link>
            </nav>
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 p-6">
          {/* Welcome section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, ProTools Store!</h1>
            <p className="text-muted-foreground">Here's what's happening with your store today.</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-white rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Quick actions */}
          <div className="mb-8">
            <Link href="/seller/products/new">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Plus className="w-5 h-5" />
                Add New Product
              </Button>
            </Link>
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-lg border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-lg font-bold text-foreground">Recent Orders</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-muted/50 border-b border-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Customer</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Product</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border hover:bg-muted/30">
                      <td className="px-6 py-4 text-sm text-foreground">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{order.product}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-foreground">{order.amount}</td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "Shipped"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
