"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    id: 1,
    title: "Where Great Gardens Begin!",
    subtitle: "Find everything you need to build your garden of your dreams",
    image: "/garden-tools-watering-can-plants.jpg",
    cta: "Shop Now",
    color: "from-green-600 to-green-800",
  },
  {
    id: 2,
    title: "Toughness Without Limits",
    subtitle: "Professional grade tools for serious work",
    image: "/power-drill-professional-tools.jpg",
    cta: "Explore",
    color: "from-yellow-600 to-orange-600",
  },
  {
    id: 3,
    title: "Powerful Performance",
    subtitle: "Brushless motor up to 1700 in-lbs RPM",
    image: "/brushless-motor-power-tool.jpg",
    cta: "Learn More",
    color: "from-blue-600 to-blue-800",
  },
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const next = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start p-8">
            <h2 className="text-4xl font-bold text-white mb-2 max-w-md">{slide.title}</h2>
            <p className="text-white mb-6 max-w-md">{slide.subtitle}</p>
            <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">{slide.cta}</Button>
          </div>
        </div>
      ))}

      {/* Navigation buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full"
      >
        <ChevronLeft className="w-6 h-6 text-primary" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full"
      >
        <ChevronRight className="w-6 h-6 text-primary" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-all ${index === current ? "bg-white w-8" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  )
}
