"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

const banners = [
  {
    id: 1,
    title: "Lawn Mower Parts",
    subtitle: "Everything you need for your lawn",
    image: "/lawn-mower-parts.png",
    cta: "Shop Now",
    color: "from-green-600 to-green-800",
  },
  {
    id: 2,
    title: "Up to 60% OFF",
    subtitle: "Clearance Items",
    description: "Fall for a Great Deal!",
    image: "/clearance-sale-discount.jpg",
    cta: "Shop Clearance",
    color: "from-red-700 to-red-900",
  },
  {
    id: 3,
    title: "Max Torque",
    subtitle: "Professional Power Tools",
    image: "/power-drill-torque.jpg",
    cta: "Explore",
    color: "from-blue-600 to-blue-800",
  },
  {
    id: 4,
    title: "Swipe Now",
    subtitle: "Pay in 2025",
    image: "/payment-options.jpg",
    cta: "Learn More",
    color: "from-amber-700 to-amber-900",
  },
]

export default function PromoBanners() {
  return (
    <section className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((banner) => (
            <Link
              key={banner.id}
              href="/shop"
              className="relative overflow-hidden rounded-lg h-64 group cursor-pointer"
            >
              <img
                src={banner.image || "/placeholder.svg"}
                alt={banner.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex flex-col justify-center items-start p-8">
                <h3 className="text-3xl font-bold text-white mb-2">{banner.title}</h3>
                {banner.description && <p className="text-white text-lg mb-4">{banner.description}</p>}
                <p className="text-white/90 mb-4">{banner.subtitle}</p>
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">{banner.cta}</Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
