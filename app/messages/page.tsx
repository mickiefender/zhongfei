"use client"

import { useState, useEffect, FormEvent } from "react"
import { useRouter } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

interface Conversation {
  id: number
  otherUserName: string
  lastMessage: string
  lastMessageTime: string
}

interface Message {
  id: number
  content: string
  createdAt: string
  isOwn: boolean
}

export default function MessagesPage() {
  const router = useRouter()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // fetchMessages is defined below and used here.
    // To satisfy the dependency array, we can define it inside useEffect or wrap it with useCallback.
    // For simplicity here, we'll keep it outside but acknowledge this for larger applications.
    const fetchConversations = async () => {
      try {
        const token = localStorage.getItem("token")
        if (!token) {
          router.push("/login")
          return
        }

        const response = await fetch("http://localhost:8080/api/messages/conversations", {
          headers: { Authorization: `Bearer ${token}` },
        })

        if (response.ok) {
          const data = await response.json()
          setConversations(data)
          if (data.length > 0) {
            setSelectedConversation(data[0])
            await fetchMessages(data[0].id)
          }
        }
      } catch (error) {
        console.error("Error fetching conversations:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchConversations()
  }, [router])

  const fetchMessages = async (conversationId: number) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`http://localhost:8080/api/messages/conversations/${conversationId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (response.ok) {
        setMessages(await response.json())
      }
    } catch (error) {
      console.error("Error fetching messages:", error)
    }
  }

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedConversation) return

    try {
      const token = localStorage.getItem("token")
      const response = await fetch("http://localhost:8080/api/messages/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId: selectedConversation.id,
          content: newMessage,
        }),
      })

      if (response.ok) {
        const message = await response.json()
        setMessages([...messages, message])
        setNewMessage("")
      }
    } catch (error) {
      console.error("Error sending message:", error)
    }
  }

  if (loading) {
    return (
      <>
        <div className="flex flex-col min-h-screen">
          <Header />
          <div className="flex-1 flex justify-center items-center">Loading...</div>
          <Footer />
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-gray-50">
        <div className="max-w-6xl mx-auto h-screen flex">
          {/* Conversations List */}
          <div className="w-full md:w-1/3 bg-white border-r border-gray-200 overflow-y-auto">
            <div className="p-4 border-b">
              <h2 className="text-xl font-bold">Messages</h2>
            </div>
            <div className="space-y-2 p-4">
              {conversations.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No conversations yet</p>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => {
                      setSelectedConversation(conv)
                      void fetchMessages(conv.id)
                    }}
                    className={`p-4 rounded-lg cursor-pointer transition ${
                      selectedConversation?.id === conv.id
                        ? "bg-green-100 border-2 border-green-600"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    <p className="font-semibold">{conv.otherUserName}</p>
                    <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(conv.lastMessageTime).toLocaleDateString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Chat Area */}
          <div className="hidden md:flex md:w-2/3 flex-col bg-white">
            {selectedConversation ? (
              <>
                {/* Header */}
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-bold">{selectedConversation.otherUserName}</h3>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isOwn ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          msg.isOwn ? "bg-green-600 text-white" : "bg-gray-200 text-gray-800"
                        }`}
                      >
                        <p>{msg.content}</p>
                        <p className="text-xs mt-1 opacity-70">{new Date(msg.createdAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <form onSubmit={sendMessage} className="p-4 border-t border-gray-200">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                    />
                    <Button type="submit" className="gap-2">
                      <Send size={20} />
                    </Button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-600">
                Select a conversation to start messaging
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
