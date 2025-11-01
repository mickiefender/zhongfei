"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, BarChart3, Package, ShoppingCart, Users, Settings, LogOut, Menu, X } from "lucide-react"

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stats = [
    { label: "Total Revenue", value: "$125,450", change: "+15.2%", icon: ShoppingCart },
    { label: "Total Products", value: "1,240", change: "+45", icon: Package },
    { label: "Total Orders", value: "3,456", change: "+128", icon: BarChart3 },
    { label: "Total Sellers", value: "89", change: "+12", icon: Users },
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
              <span className="font-bold text-primary hidden sm:inline">Zhongfei Admin</span>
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
                href="/admin/dashboard"
                className="flex items-center gap-3 px-4 py-2 rounded-lg bg-primary/10 text-primary font-semibold"
              >
                <BarChart3 className="w-5 h-5" />
                Dashboard
              </Link>
              <Link
                href="/admin/products"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <Package className="w-5 h-5" />
                Products
              </Link>
              <Link
                href="/admin/sellers"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <Users className="w-5 h-5" />
                Sellers
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted text-foreground"
              >
                <ShoppingCart className="w-5 h-5" />
                Orders
              </Link>
              <Link
                href="/admin/settings"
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
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your marketplace and monitor performance.</p>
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
          <div className="mb-8 flex gap-4">
            <Link href="/admin/products/new">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                <Plus className="w-5 h-5" />
                Add Product
              </Button>
            </Link>
            <Link href="/admin/sellers/new">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Plus className="w-5 h-5" />
                Add Seller
              </Button>
            </Link>
          </div>

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Platform Overview</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>✓ Active Sellers: 89</li>
                <li>✓ Active Products: 1,240</li>
                <li>✓ Monthly Orders: 3,456</li>
                <li>✓ Customer Satisfaction: 4.7/5</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg p-6 border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link href="/admin/sellers" className="block text-primary hover:underline">
                  → Manage Sellers
                </Link>
                <Link href="/admin/products" className="block text-primary hover:underline">
                  → Manage Products
                </Link>
                <Link href="/admin/orders" className="block text-primary hover:underline">
                  → View Orders
                </Link>
                <Link href="/admin/settings" className="block text-primary hover:underline">
                  → Platform Settings
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
