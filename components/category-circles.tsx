"use client"

import Link from "next/link"
import { Wrench, Drill, Sofa, Leaf, Hammer, Home, UtensilsCrossed, Zap } from "lucide-react"

const categories = [
  { id: 1, name: "Garage Tools", icon: Wrench, color: "bg-green-100" },
  { id: 2, name: "Drill & Screwdrivers", icon: Drill, color: "bg-green-100" },
  { id: 3, name: "Furniture", icon: Sofa, color: "bg-green-100" },
  { id: 4, name: "Plant & Decoration", icon: Leaf, color: "bg-green-100" },
  { id: 5, name: "Hammer Drill", icon: Hammer, color: "bg-green-100" },
  { id: 6, name: "Home & Garden", icon: Home, color: "bg-green-100" },
  { id: 7, name: "Kitchen", icon: UtensilsCrossed, color: "bg-green-100" },
  { id: 8, name: "Mower Power Tools", icon: Zap, color: "bg-green-100" },
]

export default function CategoryCircles() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-foreground">Explore popular categories</h2>
          <Link href="/categories" className="text-primary hover:underline text-sm font-semibold">
            See all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={`/category/${category.id}`}
                className="flex flex-col items-center gap-3 p-4 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className={`${category.color} w-20 h-20 rounded-full flex items-center justify-center`}>
                  <Icon className="w-10 h-10 text-primary" />
                </div>
                <span className="text-center text-sm font-medium text-foreground">{category.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
