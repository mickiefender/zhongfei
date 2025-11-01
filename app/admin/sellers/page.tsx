"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Edit2, Trash2, CheckCircle, XCircle } from "lucide-react"

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch("http://localhost:8080/api/admin/sellers", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) {
          setSellers(await response.json())
        }
      } catch (error) {
        console.error("Error fetching sellers:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchSellers()
  }, [])

  const approveSeller = async (sellerId) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/admin/sellers/${sellerId}/approve`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })
      setSellers(sellers.map((s) => (s.id === sellerId ? { ...s, status: "APPROVED" } : s)))
    } catch (error) {
      console.error("Error approving seller:", error)
    }
  }

  const rejectSeller = async (sellerId) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/admin/sellers/${sellerId}/reject`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
      })
      setSellers(sellers.map((s) => (s.id === sellerId ? { ...s, status: "REJECTED" } : s)))
    } catch (error) {
      console.error("Error rejecting seller:", error)
    }
  }

  const deleteSeller = async (sellerId) => {
    if (!confirm("Are you sure you want to delete this seller?")) return
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/admin/sellers/${sellerId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setSellers(sellers.filter((s) => s.id !== sellerId))
    } catch (error) {
      console.error("Error deleting seller:", error)
    }
  }

  const filteredSellers = sellers.filter((s) => (filter === "all" ? true : s.status === filter))

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Manage Sellers</h1>
          <Link href="/admin/sellers/new">
            <Button className="gap-2">
              <Plus size={20} />
              Add Seller
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {["all", "PENDING", "APPROVED", "REJECTED"].map((status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              onClick={() => setFilter(status)}
              className="capitalize"
            >
              {status}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="space-y-4">
            {filteredSellers.map((seller) => (
              <Card key={seller.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold">{seller.storeName}</h3>
                    <p className="text-gray-600">{seller.email}</p>
                    <p className="text-sm text-gray-500 mt-2">{seller.description}</p>
                    <div className="flex gap-4 mt-4 text-sm">
                      <span>Products: {seller.productCount || 0}</span>
                      <span>Rating: ⭐ {seller.rating || 0}</span>
                      <span
                        className={`px-2 py-1 rounded ${
                          seller.status === "APPROVED"
                            ? "bg-green-100 text-green-800"
                            : seller.status === "PENDING"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }`}
                      >
                        {seller.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {seller.status === "PENDING" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => approveSeller(seller.id)}
                          className="bg-green-600 hover:bg-green-700 gap-1"
                        >
                          <CheckCircle size={16} />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => rejectSeller(seller.id)}
                          className="gap-1"
                        >
                          <XCircle size={16} />
                          Reject
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="outline" className="gap-1 bg-transparent">
                      <Edit2 size={16} />
                      Edit
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => deleteSeller(seller.id)} className="gap-1">
                      <Trash2 size={16} />
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
