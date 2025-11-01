"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface Product {
  id: number
  name: string
  description: string
  price: number
  image: string
  rating: number
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState<Product[]>([])
  const [loading, setLoading] = useState(!!query)
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 10000,
    category: "",
    rating: 0,
  })

  useEffect(() => {
    const searchProducts = async () => {
      try {
        const params = new URLSearchParams({
          search: query,
          minPrice: String(filters.minPrice),
          maxPrice: String(filters.maxPrice),
          ...(filters.category && { category: filters.category }),
          ...(filters.rating && { minRating: String(filters.rating) }),
        })

        const response = await fetch(`http://localhost:8080/api/products/search?${params}`)
        if (response.ok) {
          setResults(await response.json())
        }
      } catch (error) {
        console.error("Error searching products:", error)
      } finally {
        setLoading(false)
      }
    }

    if (query) {
      searchProducts()
    } else {
      setLoading(false)
    } 
  }, [query, filters])

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold mb-2">Search Results</h1>
          <p className="text-gray-600 mb-8">
            {loading ? "Searching..." : `Found ${results.length} results for "${query}"`}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Filters */}
            <div className="md:col-span-1">
              <Card className="p-6 sticky top-4">
                <h3 className="font-bold mb-4">Filters</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Price Range</label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({ ...filters, minPrice: Number(e.target.value) })}
                        className="w-1/2 px-2 py-1 border rounded text-sm"
                      />
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({ ...filters, maxPrice: Number(e.target.value) })}
                        className="w-1/2 px-2 py-1 border rounded text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Rating</label>
                    <select
                      value={filters.rating}
                      onChange={(e) => setFilters({ ...filters, rating: Number(e.target.value) })}
                      className="w-full px-3 py-2 border rounded text-sm"
                    >
                      <option value={0}>All Ratings</option>
                      <option value={4}>4+ Stars</option>
                      <option value={3}>3+ Stars</option>
                      <option value={2}>2+ Stars</option>
                      <option value={1}>1+ Stars</option>
                    </select>
                  </div>
                </div>
              </Card>
            </div>

            {/* Results */}
            <div className="md:col-span-3">
              {loading ? (
                <div className="text-center py-12">Loading...</div>
              ) : results.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-gray-600">No products found matching your search.</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((product) => (
                    <Link key={product.id} href={`/product/${product.id}`}>
                      <Card className="overflow-hidden hover:shadow-lg transition cursor-pointer h-full">
                        <div className="aspect-square bg-gray-200">
                          <img
                            src={product.image || "/placeholder.svg?height=300&width=300"}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold truncate">{product.name}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{product.description}</p>
                          <div className="flex justify-between items-center">
                            <span className="text-green-600 font-bold text-lg">${product.price}</span>
                            <span className="text-sm text-gray-600">⭐ {product.rating || 0}</span>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
