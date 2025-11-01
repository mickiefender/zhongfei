"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingCart, User, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [cartCount] = useState(2)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <span>Welcome to Zhongfei Market</span>
          <div className="flex gap-4">
            <Link href="/wishlist" className="hover:underline">
              Wishlist
            </Link>
            <button className="hover:underline">ENG</button>
            <button className="hover:underline">USD</button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-lg">Z</span>
            </div>
            <span className="font-bold text-xl text-primary hidden sm:inline">Zhongfei</span>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-md hidden md:flex">
            <form action="/search" method="get" className="relative w-full">
              <input
                type="text"
                name="q"
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="absolute right-3 top-2.5">
                <Search className="w-5 h-5 text-muted-foreground" />
              </button>
            </form>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <Link href="/profile">
              <Button variant="ghost" size="sm" className="hidden sm:flex gap-2">
                <User className="w-4 h-4" />
                <span>Account</span>
              </Button>
            </Link>
            <Link href="/cart">
              <Button variant="ghost" size="sm" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 border-t border-border pt-4">
          <button className="flex items-center gap-2 text-primary font-semibold hover:text-primary/80">
           
          </button>
          <nav className="hidden md:flex gap-6 text-sm">
            <Link href="/" className="hover:text-primary">
              HOME
            </Link>
            <Link href="/shop" className="hover:text-primary">
              SHOP
            </Link>
            <Link href="/promotions" className="hover:text-primary">
              PROMOTIONS
            </Link>
            <Link href="/blog" className="hover:text-primary">
              BLOG
            </Link>
            <Link href="/about" className="hover:text-primary">
              ABOUT US
            </Link>
            <Link href="/pages" className="hover:text-primary">
              PAGES
            </Link>
          </nav>
          <div className="ml-auto hidden md:flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">📞 +1-234-567-8900</span>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border p-4 space-y-2">
          <Link href="/" className="block py-2 hover:text-primary">
            HOME
          </Link>
          <Link href="/shop" className="block py-2 hover:text-primary">
            SHOP
          </Link>
          <Link href="/promotions" className="block py-2 hover:text-primary">
            PROMOTIONS
          </Link>
          <Link href="/blog" className="block py-2 hover:text-primary">
            BLOG
          </Link>
          <Link href="/about" className="block py-2 hover:text-primary">
            ABOUT US
          </Link>
        </div>
      )}
    </header>
  )
}

export default Header
