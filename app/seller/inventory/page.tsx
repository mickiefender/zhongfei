"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit2, AlertCircle } from "lucide-react"

export default function InventoryPage() {
  const [inventory, setInventory] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [editStock, setEditStock] = useState("")

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch("http://localhost:8080/api/seller/inventory", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) {
          setInventory(await response.json())
        }
      } catch (error) {
        console.error("Error fetching inventory:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchInventory()
  }, [])

  const updateStock = async (productId, newStock) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/seller/inventory/${productId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ stock: newStock }),
      })
      setInventory(inventory.map((item) => (item.id === productId ? { ...item, stock: newStock } : item)))
      setEditingId(null)
    } catch (error) {
      console.error("Error updating stock:", error)
    }
  }

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">Loading...</div>
      </>
    )
  }

  const lowStockItems = inventory.filter((item) => item.stock < 10)

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">Inventory Management</h1>

          {lowStockItems.length > 0 && (
            <Card className="p-4 mb-6 bg-yellow-50 border-yellow-200">
              <div className="flex gap-3">
                <AlertCircle className="text-yellow-600 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-yellow-800">Low Stock Alert</p>
                  <p className="text-sm text-yellow-700">{lowStockItems.length} products have low stock levels</p>
                </div>
              </div>
            </Card>
          )}

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg overflow-hidden">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Product</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">SKU</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Current Stock</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Reorder Level</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium">{item.productName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.sku}</td>
                    <td className="px-6 py-4 text-sm">
                      {editingId === item.id ? (
                        <input
                          type="number"
                          value={editStock}
                          onChange={(e) => setEditStock(e.target.value)}
                          className="w-20 px-2 py-1 border rounded"
                        />
                      ) : (
                        <span className={item.stock < 10 ? "text-red-600 font-bold" : ""}>{item.stock}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm">{item.reorderLevel}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.stock < 10
                            ? "bg-red-100 text-red-800"
                            : item.stock < 20
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {item.stock < 10 ? "Low" : item.stock < 20 ? "Medium" : "High"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {editingId === item.id ? (
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => updateStock(item.id, Number.parseInt(editStock))}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Save
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(item.id)
                            setEditStock(item.stock)
                          }}
                          className="gap-1"
                        >
                          <Edit2 size={16} />
                          Edit
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  )
}
