"use client"

import Link from "next/link"
import { Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const sellers = [
  {
    id: 1,
    name: "ProTools Store",
    rating: 4.8,
    reviews: 1250,
    followers: 5420,
    image: "/professional-tools-store.jpg",
    location: "New York, USA",
    badge: "Top Seller",
  },
  {
    id: 2,
    name: "GreenGarden Co",
    rating: 4.7,
    reviews: 892,
    followers: 3210,
    image: "/placeholder.svg?height=200&width=200",
    location: "California, USA",
    badge: "Verified",
  },
  {
    id: 3,
    name: "BuildRight Tools",
    rating: 4.9,
    reviews: 2156,
    followers: 7890,
    image: "/placeholder.svg?height=200&width=200",
    location: "Texas, USA",
    badge: "Top Seller",
  },
  {
    id: 4,
    name: "CutMaster Pro",
    rating: 4.6,
    reviews: 654,
    followers: 2340,
    image: "/placeholder.svg?height=200&width=200",
    location: "Florida, USA",
    badge: "Verified",
  },
]

export default function TopSellers() {
  return (
    <section className="py-12 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-foreground">Top Best Seller</h2>
          <Link href="/sellers" className="text-primary hover:underline text-sm font-semibold">
            See all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sellers.map((seller) => (
            <Link
              key={seller.id}
              href={`/seller/${seller.id}`}
              className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden bg-muted h-40">
                <img
                  src={seller.image || "/placeholder.svg"}
                  alt={seller.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
                <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs font-semibold">
                  {seller.badge}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2">{seller.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{seller.rating}</span>
                  <span className="text-xs text-muted-foreground">({seller.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="w-3 h-3" />
                  {seller.location}
                </div>
                <div className="text-sm text-muted-foreground mb-4">{seller.followers.toLocaleString()} followers</div>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Visit Store</Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
