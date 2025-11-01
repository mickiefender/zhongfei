"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface OrderData {
  orderId: number
  subtotal: number
  shipping: number
  tax: number
  totalAmount: number
}

export default function PaymentPage() {
  const router = useRouter()
  const [orderData, setOrderData] = useState<OrderData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")

  useEffect(() => {
    const data = sessionStorage.getItem("orderData")
    if (!data) {
      router.push("/checkout")
      return
    }
    setOrderData(JSON.parse(data))
  }, [router])

  const handlePaystackPayment = async (e) => {
    e.preventDefault()
    if (!email || !phone) {
      setError("Please enter email and phone number")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem("token")

      // Initialize Paystack payment
      const response = await fetch("http://localhost:8080/api/payments/initialize", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          orderId: orderData.orderId,
          amount: orderData.totalAmount,
          email: email,
          phone: phone,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to initialize payment")
      }

      const paymentData = await response.json()

      // Redirect to Paystack payment page
      if (paymentData.authorizationUrl) {
        window.location.href = paymentData.authorizationUrl
      } else {
        setError("Failed to get payment URL")
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!orderData) {
    return (
      <>
        <Header />
        <div className="flex justify-center items-center min-h-screen">Loading...</div>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="p-8">
            <h1 className="text-3xl font-bold mb-8">Payment</h1>

            <div className="mb-8 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between mb-2">
                <span>Subtotal</span>
                <span>${orderData.subtotal}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Shipping</span>
                <span>${orderData.shipping}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Tax</span>
                <span>${orderData.tax}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-green-600">${orderData.totalAmount}</span>
              </div>
            </div>

            <form onSubmit={handlePaystackPayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+234 (0) 123 456 7890"
                  required
                />
              </div>

              {error && <div className="text-red-600 text-sm">{error}</div>}

              <Button type="submit" disabled={loading} className="w-full bg-green-600 hover:bg-green-700">
                {loading ? "Processing..." : `Pay ₦${(orderData.totalAmount * 550).toLocaleString()} with Paystack`}
              </Button>

              <p className="text-xs text-gray-500 text-center">
                You will be redirected to Paystack to complete your payment securely
              </p>
            </form>
          </Card>
        </div>
      </main>
    </>
  )
}
