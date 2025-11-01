"use client"

import { useState } from "react"
import { Heart } from "lucide-react"

export function WishlistButton({ productId, isWishlisted = false }) {
  const [wishlisted, setWishlisted] = useState(isWishlisted)

  const toggleWishlist = async () => {
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        alert("Please login to add to wishlist")
        return
      }

      const method = wishlisted ? "DELETE" : "POST"
      const response = await fetch(`http://localhost:8080/api/wishlist/${productId}`, {
        method,
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setWishlisted(!wishlisted)
      }
    } catch (error) {
      console.error("Error toggling wishlist:", error)
    }
  }

  return (
    <button
      onClick={toggleWishlist}
      className={`p-2 rounded-full transition ${
        wishlisted ? "bg-red-100 text-red-600" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      <Heart size={20} fill={wishlisted ? "currentColor" : "none"} />
    </button>
  )
}
