"use client"

import { Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "Professional Power Drill",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 128,
    image: "/professional-power-drill.jpg",
    seller: "TechTools Co",
    inStock: true,
  },
  {
    id: 2,
    name: "Garden Tool Set",
    price: 45.99,
    originalPrice: 65.99,
    rating: 4.8,
    reviews: 256,
    image: "/garden-tool-set.jpg",
    seller: "GreenGarden",
    inStock: true,
  },
  {
    id: 3,
    name: "Cordless Screwdriver",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.3,
    reviews: 89,
    image: "/cordless-screwdriver.jpg",
    seller: "ProTools",
    inStock: true,
  },
  {
    id: 4,
    name: "Lawn Mower",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.6,
    reviews: 342,
    image: "/suburban-lawn-mower.png",
    seller: "OutdoorPro",
    inStock: false,
  },
  {
    id: 5,
    name: "Hammer Set",
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.4,
    reviews: 156,
    image: "/hammer-set.jpg",
    seller: "BuildRight",
    inStock: true,
  },
  {
    id: 6,
    name: "Circular Saw",
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviews: 203,
    image: "/circular-saw.png",
    seller: "CutMaster",
    inStock: true,
  },
  {
    id: 7,
    name: "Measuring Tape",
    price: 12.99,
    originalPrice: 19.99,
    rating: 4.2,
    reviews: 67,
    image: "/measuring-tape.png",
    seller: "Precision Tools",
    inStock: true,
  },
  {
    id: 8,
    name: "Wrench Set",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.5,
    reviews: 134,
    image: "/wrench-set.jpg",
    seller: "MechanicPro",
    inStock: true,
  },
]

export default function ProductGrid() {
  return (
    <section className="py-12 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold mb-8 text-foreground">Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden bg-muted h-48">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                {product.originalPrice > product.price && (
                  <div className="absolute top-2 right-2 bg-destructive text-white px-2 py-1 rounded text-sm font-semibold">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                  </div>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white font-semibold">Out of Stock</span>
                  </div>
                )}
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
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-muted-foreground line-through ml-2">${product.originalPrice}</span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    onClick={(e) => {
                      e.preventDefault()
                    }}
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
