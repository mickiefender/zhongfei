"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RotateCcw } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  // Mock product data
  const product = {
    id: params.id,
    name: "Professional Power Drill",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 128,
    seller: "ProTools Store",
    description:
      "High-performance cordless drill with brushless motor. Perfect for professional and DIY projects. Features variable speed control, LED work light, and ergonomic design.",
    images: ["/professional-power-drill.jpg", "/placeholder.svg", "/placeholder.svg"],
    inStock: true,
    stockQuantity: 45,
    specifications: {
      motor: "Brushless Motor",
      voltage: "20V",
      speed: "0-1500 RPM",
      chuckSize: "1/2 inch",
      weight: "3.6 lbs",
      warranty: "2 years",
    },
  }

  const reviews = [
    {
      id: 1,
      author: "John Doe",
      rating: 5,
      title: "Excellent drill!",
      comment: "Great quality and performance. Highly recommended!",
      date: "2 weeks ago",
    },
    {
      id: 2,
      author: "Jane Smith",
      rating: 4,
      title: "Good value for money",
      comment: "Works well for most tasks. Battery life could be better.",
      date: "1 month ago",
    },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-primary">
              Shop
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Images */}
            <div>
              <div className="bg-muted rounded-lg overflow-hidden mb-4 h-96">
                <img
                  src={product.images[0] || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {product.images.map((image, index) => (
                  <div key={index} className="bg-muted rounded-lg overflow-hidden cursor-pointer hover:opacity-80">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`View ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-2">{product.seller}</p>
                <h1 className="text-3xl font-bold text-foreground mb-4">{product.name}</h1>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-muted-foreground">({product.reviews} reviews)</span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${product.inStock ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl font-bold text-primary">${product.price}</span>
                    <span className="text-xl text-muted-foreground line-through">${product.originalPrice}</span>
                    <span className="text-lg font-semibold text-green-600">
                      Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  </div>
                </div>

                <p className="text-foreground mb-6">{product.description}</p>

                {/* Quantity and Add to Cart */}
                <div className="flex gap-4 mb-6">
                  <div className="flex items-center gap-2 border border-border rounded-lg">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-muted">
                      −
                    </button>
                    <span className="px-4 py-2 font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-muted">
                      +
                    </button>
                  </div>
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 py-2">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-transparent border-border"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-destructive text-destructive" : ""}`} />
                  </Button>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-6 pb-6 border-b border-border">
                  <div className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-primary" />
                    <span className="text-foreground">Free shipping on orders over $100</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="text-foreground">2-year warranty included</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-primary" />
                    <span className="text-foreground">30-day money-back guarantee</span>
                  </div>
                </div>

                {/* Share */}
                <div className="flex items-center gap-2">
                  <span className="text-foreground">Share:</span>
                  <Button variant="ghost" size="sm">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Specifications and Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Specifications */}
            <div className="bg-white rounded-lg border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Specifications</h2>
              <div className="space-y-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-border last:border-b-0">
                    <span className="text-muted-foreground capitalize">{key}</span>
                    <span className="font-semibold text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg border border-border p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="pb-4 border-b border-border last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-foreground">{review.author}</span>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="font-semibold text-foreground mb-1">{review.title}</p>
                    <p className="text-sm text-muted-foreground mb-2">{review.comment}</p>
                    <p className="text-xs text-muted-foreground">{review.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
