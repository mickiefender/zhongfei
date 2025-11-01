"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface WishlistItem {
  id: number
  name: string
  price: number
  image: string
  productId: number // Assuming this is the product ID
}

export default function WishlistPage() {
  const router = useRouter()
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const response = await fetch("http://localhost:8080/api/wishlist", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          setWishlistItems(await response.json())
        }
      } catch (error) {
        console.error("Error fetching wishlist:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchWishlist()
  }, [router])

  const removeFromWishlist = async (productId) => {
    try {
      const token = localStorage.getItem("token")
      await fetch(`http://localhost:8080/api/wishlist/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      setWishlistItems(wishlistItems.filter((item) => item.id !== productId))
    } catch (error) {
      console.error("Error removing from wishlist:", error)
    }
  }

  const addToCart = async (product) => {
    try {
      const token = localStorage.getItem("token")
      await fetch("http://localhost:8080/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
        }),
      })
      alert("Added to cart!")
    } catch (error) {
      console.error("Error adding to cart:", error)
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

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>

          {wishlistItems.length === 0 ? (
            <Card className="p-12 text-center">
              <p className="text-gray-600 mb-4">Your wishlist is empty</p>
              <Link href="/shop">
                <Button>Continue Shopping</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistItems.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition">
                  <div className="aspect-square bg-gray-200 relative">
                    <img
                      src={item.image || "/placeholder.svg?height=300&width=300"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold truncate">{item.name}</h3>
                    <p className="text-green-600 font-bold text-lg my-2">${item.price}</p>
                    <div className="flex gap-2">
                      <Button onClick={() => addToCart(item)} className="flex-1 text-sm">
                        Add to Cart
                      </Button>
                      <Button
                        onClick={() => removeFromWishlist(item.id)}
                        variant="outline"
                        className="flex-1 text-sm"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
