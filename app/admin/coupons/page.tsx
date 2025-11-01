"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus, Edit2, Trash2 } from "lucide-react"

export default function CouponsPage() {
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const token = localStorage.getItem("token")
        const response = await fetch("http://localhost:8080/api/admin/coupons", {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) {
          setCoupons(await response.json())
        }
      } catch (error) {
        console.error("Error fetching coupons:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCoupons()
  }, [])

  const deleteCoupon = async (couponId) => {
    if (!confirm("Are you sure you want to delete this coupon?")) return
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/admin/coupons/${couponId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setCoupons(coupons.filter((c) => c.id !== couponId))
    } catch (error) {
      console.error("Error deleting coupon:", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Manage Coupons</h1>
          <Link href="/admin/coupons/new">
            <Button className="gap-2">
              <Plus size={20} />
              Create Coupon
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : (
          <div className="space-y-4">
            {coupons.map((coupon) => (
              <Card key={coupon.id} className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <h3 className="text-lg font-bold">{coupon.code}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          coupon.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {coupon.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{coupon.description}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Discount</p>
                        <p className="font-semibold">
                          {coupon.discountType === "PERCENTAGE"
                            ? `${coupon.discountValue}%`
                            : `$${coupon.discountValue}`}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Min Purchase</p>
                        <p className="font-semibold">${coupon.minPurchaseAmount}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Usage</p>
                        <p className="font-semibold">
                          {coupon.usageCount}/{coupon.maxUsage}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Expires</p>
                        <p className="font-semibold">{new Date(coupon.expiryDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/admin/coupons/${coupon.id}/edit`}>
                      <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                        <Edit2 size={16} />
                        Edit
                      </Button>
                    </Link>
                    <Button variant="destructive" size="sm" onClick={() => deleteCoupon(coupon.id)} className="gap-1">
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
