"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const trendingProducts = [
  {
    id: 1,
    name: "Professional Tool Kit",
    price: 129.99,
    originalPrice: 189.99,
    rating: 4.8,
    reviews: 342,
    image: "/professional-tool-kit.jpg",
    seller: "ProTools",
  },
  {
    id: 2,
    name: "Power Drill Set",
    price: 99.99,
    originalPrice: 149.99,
    rating: 4.6,
    reviews: 256,
    image: "/power-drill-set.jpg",
    seller: "TechTools",
  },
  {
    id: 3,
    name: "Garden Tool Set",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.7,
    reviews: 189,
    image: "/garden-tool-set.jpg",
    seller: "GreenGarden",
  },
  {
    id: 4,
    name: "Hammer & Wrench Set",
    price: 49.99,
    originalPrice: 79.99,
    rating: 4.5,
    reviews: 134,
    image: "/hammer-wrench-set.jpg",
    seller: "BuildRight",
  },
  {
    id: 5,
    name: "Circular Saw Pro",
    price: 119.99,
    originalPrice: 179.99,
    rating: 4.9,
    reviews: 267,
    image: "/circular-saw-professional.jpg",
    seller: "CutMaster",
  },
]

export default function TrendingCarousel() {
  const [scrollPosition, setScrollPosition] = useState(0)

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("trending-scroll")
    if (container) {
      const scrollAmount = 300
      const newPosition =
        direction === "left" ? Math.max(0, scrollPosition - scrollAmount) : scrollPosition + scrollAmount
      container.scrollLeft = newPosition
      setScrollPosition(newPosition)
    }
  }

  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-semibold">
              Top 25
            </div>
            <h2 className="text-2xl font-bold text-foreground">Trending Combo & Deal</h2>
          </div>
          <Link href="/trending" className="text-primary hover:underline text-sm font-semibold">
            See all →
          </Link>
        </div>

        <div className="relative">
          <div
            id="trending-scroll"
            className="flex gap-4 overflow-x-auto scroll-smooth pb-4"
            style={{ scrollBehavior: "smooth" }}
          >
            {trendingProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="flex-shrink-0 w-64 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="relative overflow-hidden bg-muted h-48">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 right-2 bg-destructive text-white px-2 py-1 rounded text-sm font-semibold">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">{product.seller}</p>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary">${product.price}</span>
                      <span className="text-sm text-muted-foreground line-through ml-2">${product.originalPrice}</span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                      onClick={(e) => e.preventDefault()}
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Navigation buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white hover:bg-muted p-2 rounded-full shadow-lg"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white hover:bg-muted p-2 rounded-full shadow-lg"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  )
}
