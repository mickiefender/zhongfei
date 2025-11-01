"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SellerProfilePage() {
  const params = useParams()
  const sellerId = params.id
  const [seller, setSeller] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSellerData = async () => {
      try {
        const [sellerRes, productsRes] = await Promise.all([
          fetch(`http://localhost:8080/api/sellers/${sellerId}`),
          fetch(`http://localhost:8080/api/sellers/${sellerId}/products`),
        ])

        if (sellerRes.ok) setSeller(await sellerRes.json())
        if (productsRes.ok) setProducts(await productsRes.json())
      } catch (error) {
        console.error("Error fetching seller data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSellerData()
  }, [sellerId])

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">Loading...</div>
      </>
    )
  }

  if (!seller) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">Seller not found</div>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* Seller Info */}
          <Card className="p-8 mb-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">{seller.storeName}</h1>
                <p className="text-gray-600 mb-4">{seller.description}</p>
                <div className="flex gap-6">
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-2xl font-bold">⭐ {seller.rating || 0}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Products</p>
                    <p className="text-2xl font-bold">{products.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Followers</p>
                    <p className="text-2xl font-bold">{seller.followers || 0}</p>
                  </div>
                </div>
              </div>
              <Button className="bg-green-600 hover:bg-green-700">Follow Store</Button>
            </div>
          </Card>

          {/* Products */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Products from this Seller</h2>
            {products.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-gray-600">No products available from this seller.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <Link key={product.id} href={`/product/${product.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition cursor-pointer">
                      <div className="aspect-square bg-gray-200">
                        <img
                          src={product.image || "/placeholder.svg?height=300&width=300"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold truncate">{product.name}</h3>
                        <p className="text-green-600 font-bold text-lg my-2">${product.price}</p>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">⭐ {product.rating || 0}</span>
                          <span className="text-gray-600">{product.sold || 0} sold</span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
