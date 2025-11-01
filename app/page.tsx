"use client"
import Header from "@/components/header"
import HeroCarousel from "@/components/hero-carousel"
import CategoryCircles from "@/components/category-circles"
import ProductGrid from "@/components/product-grid"
import TrendingCarousel from "@/components/trending-carousel"
import PromoBanners from "@/components/promo-banners"
import TopSellers from "@/components/top-sellers"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="w-full">
        <HeroCarousel />
        <CategoryCircles />
        <ProductGrid />
        <PromoBanners />
        <TrendingCarousel />
        <TopSellers />
      </main>
      <Footer />
    </div>
  )
}
