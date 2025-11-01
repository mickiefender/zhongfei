"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star, ShoppingCart, Filter, X } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function ShopPage() {
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 500])

  const categories = [
    "Garage Tools",
    "Drill & Screwdrivers",
    "Furniture",
    "Plant & Decoration",
    "Hammer Drill",
    "Home & Garden",
    "Kitchen",
    "Mower Power Tools",
  ]

  const products = [
    {
      id: 1,
      name: "Professional Power Drill",
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.5,
      reviews: 128,
      image: "/professional-power-drill.jpg",
      seller: "ProTools",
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
      seller: "Precision",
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-foreground mb-8">Shop All Products</h1>

          <div className="flex gap-8">
            {/* Filters */}
            <div className={`${showFilters ? "block" : "hidden"} md:block md:w-64 flex-shrink-0`}>
              <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
                <div className="flex items-center justify-between mb-4 md:hidden">
                  <h2 className="font-bold text-foreground">Filters</h2>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(selectedCategory === category ? null : category)}
                          className="rounded"
                        />
                        <span className="text-foreground">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-3">Price Range</h3>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number.parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Filter */}
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Rating</h3>
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded" />
                        <div className="flex items-center gap-1">
                          {[...Array(rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                          <span className="text-sm text-muted-foreground ml-1">{rating}+</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-6 md:hidden">
                <span className="text-sm text-muted-foreground">{products.length} products</span>
                <button onClick={() => setShowFilters(true)} className="flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filters
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                            <span className="text-sm text-muted-foreground line-through ml-2">
                              ${product.originalPrice}
                            </span>
                          )}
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
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
