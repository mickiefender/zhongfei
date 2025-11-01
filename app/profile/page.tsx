"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface User {
  firstName: string
  lastName: string
  email: string
  phone: string
}

interface Address {
  id: number
  label: string
  street: string
  city: string
  state: string
  zipCode: string
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("profile")
  const [editMode, setEditMode] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  })

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const response = await fetch("http://localhost:8080/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setUser(data)
          setFormData({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            email: data.email || "",
            phone: data.phone || "",
          })
        }
      } catch (error) {
        console.error("Error fetching profile:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUserProfile()
  }, [router])

  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) return

        const response = await fetch("http://localhost:8080/api/addresses", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          setAddresses(await response.json())
        }
      } catch (error) {
        console.error("Error fetching addresses:", error)
      }
    }

    if (activeTab === "addresses") {
      fetchAddresses()
    }
  }, [activeTab])

  const handleUpdateProfile = async (e: { preventDefault: () => void }) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:8080/api/users/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setUser(await response.json())
        setEditMode(false)
        alert("Profile updated successfully!")
      }
    } catch (error) {
      console.error("Error updating profile:", error)
      alert("Failed to update profile")
    }
  }

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">
          <div className="text-center">Loading...</div>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Sidebar */}
            <div className="md:col-span-1">
              <Card className="p-6">
                <div className="space-y-4">
                  <button
                    onClick={() => setActiveTab("profile")}
                    className={`w-full text-left px-4 py-2 rounded ${
                      activeTab === "profile" ? "bg-green-600 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    My Profile
                  </button>
                  <button
                    onClick={() => setActiveTab("addresses")}
                    className={`w-full text-left px-4 py-2 rounded ${
                      activeTab === "addresses" ? "bg-green-600 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    Addresses
                  </button>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className={`w-full text-left px-4 py-2 rounded ${
                      activeTab === "orders" ? "bg-green-600 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    My Orders
                  </button>
                  <button
                    onClick={() => setActiveTab("wishlist")}
                    className={`w-full text-left px-4 py-2 rounded ${
                      activeTab === "wishlist" ? "bg-green-600 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    Wishlist
                  </button>
                  <button
                    onClick={() => {
                      localStorage.removeItem("token")
                      router.push("/")
                    }}
                    className="w-full text-left px-4 py-2 rounded hover:bg-red-100 text-red-600"
                  >
                    Logout
                  </button>
                </div>
              </Card>
            </div>

            {/* Main Content */}
            <div className="md:col-span-3">
              {activeTab === "profile" && (
                <Card className="p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">My Profile</h2>
                    <Button onClick={() => setEditMode(!editMode)} variant={editMode ? "destructive" : "default"}>
                      {editMode ? "Cancel" : "Edit"}
                    </Button>
                  </div>

                  {editMode ? (
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">First Name</label>
                          <input
                            type="text"
                            value={formData.firstName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                firstName: e.target.value,
                              })
                            }
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Last Name</label>
                          <input
                            type="text"
                            value={formData.lastName}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                lastName: e.target.value,
                              })
                            }
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                        />
                      </div>
                      <Button type="submit" className="w-full">
                        Save Changes
                      </Button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">First Name</p>
                          <p className="text-lg font-semibold">{user?.firstName || "N/A"}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Last Name</p>
                          <p className="text-lg font-semibold">{user?.lastName || "N/A"}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Email</p>
                        <p className="text-lg font-semibold">{user?.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Phone</p>
                        <p className="text-lg font-semibold">{user?.phone || "N/A"}</p>
                      </div>
                    </div>
                  )}
                </Card>
              )}

              {activeTab === "addresses" && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">My Addresses</h2>
                  <Link href="/profile/addresses/new">
                    <Button className="mb-6">Add New Address</Button>
                  </Link>
                  <div className="space-y-4">
                    {addresses.length === 0 ? (
                      <p className="text-gray-600">No addresses saved yet.</p>
                    ) : (
                      addresses.map((address) => (
                        <div key={address.id} className="border rounded-lg p-4 hover:shadow-md transition">
                          <p className="font-semibold">{address.label}</p>
                          <p className="text-gray-600">{address.street}</p>
                          <p className="text-gray-600">
                            {address.city}, {address.state} {address.zipCode}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </Card>
              )}

              {activeTab === "orders" && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">My Orders</h2>
                  <Link href="/profile/orders">
                    <Button variant="outline">View All Orders</Button>
                  </Link>
                </Card>
              )}

              {activeTab === "wishlist" && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold mb-6">My Wishlist</h2>
                  <Link href="/profile/wishlist">
                    <Button variant="outline">View Wishlist</Button>
                  </Link>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
