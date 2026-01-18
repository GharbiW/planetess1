"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { 
  ShoppingBag, 
  Ticket, 
  Tag, 
  Star, 
  ChevronRight, 
  Calendar, 
  MapPin, 
  Clock, 
  Plus, 
  Minus, 
  X,
  ShoppingCart,
  Trash2,
  Check
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { PageHeader } from "@/components/page-header"
import { BottomNav } from "@/components/bottom-nav"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

// Real products with user's images
const products = [
  { 
    id: "1", 
    name: "Maillot Home 2024/25 - Édition Centenaire", 
    price: 129, 
    originalPrice: 149,
    image: "https://i.postimg.cc/zvcw4dSG/1.png", 
    badge: "NEW", 
    category: "Maillots",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Maillot officiel domicile édition centenaire"
  },
  { 
    id: "2", 
    name: "Training Kit ESS 2024/25", 
    price: 89, 
    originalPrice: null,
    image: "https://i.postimg.cc/pXmJKHRD/2.png", 
    badge: null, 
    category: "Training",
    sizes: ["S", "M", "L", "XL"],
    description: "Kit d'entraînement officiel"
  },
  { 
    id: "3", 
    name: "Veste Anthem ESS", 
    price: 159, 
    originalPrice: 189,
    image: "https://i.postimg.cc/MKnm1SqV/3.png", 
    badge: "PROMO", 
    category: "Vestes",
    sizes: ["S", "M", "L", "XL"],
    description: "Veste anthem officielle"
  },
  { 
    id: "4", 
    name: "Survêtement Complet ESS", 
    price: 199, 
    originalPrice: null,
    image: "https://i.postimg.cc/158rDQsG/4.png", 
    badge: "BEST", 
    category: "Training",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Survêtement complet officiel"
  },
  { 
    id: "5", 
    name: "Polo ESS Premium", 
    price: 79, 
    originalPrice: 99,
    image: "https://i.postimg.cc/wTncVGjt/5.png", 
    badge: null, 
    category: "Casual",
    sizes: ["S", "M", "L", "XL"],
    description: "Polo premium supporter"
  },
]

const tickets = [
  { id: "1", match: "ESS vs CA", date: "15 Jan 2026", time: "20:00", venue: "Stade Olympique de Sousse", price: 20, available: true },
  { id: "2", match: "ESS vs EST", date: "22 Jan 2026", time: "18:00", venue: "Stade Olympique de Sousse", price: 25, available: true },
  { id: "3", match: "ESS vs CSS", date: "29 Jan 2026", time: "20:00", venue: "Stade Olympique de Sousse", price: 15, available: false },
]

interface CartItem {
  id: string
  name: string
  price: number
  image: string
  size?: string
  quantity: number
}

export default function ShopPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({})
  const [showAddedToast, setShowAddedToast] = useState(false)
  const [lastAddedItem, setLastAddedItem] = useState("")
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product: typeof products[0]) => {
    const size = selectedSizes[product.id] || product.sizes[1] // Default to M
    const existingItem = cart.find(item => item.id === product.id && item.size === size)
    
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id && item.size === size 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        quantity: 1
      }])
    }
    
    setLastAddedItem(product.name)
    setShowAddedToast(true)
    setTimeout(() => setShowAddedToast(false), 2000)
  }

  const updateQuantity = (id: string, size: string | undefined, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id && item.size === size) {
        const newQuantity = item.quantity + delta
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item
      }
      return item
    }).filter(item => item.quantity > 0))
  }

  const removeFromCart = (id: string, size: string | undefined) => {
    setCart(cart.filter(item => !(item.id === id && item.size === size)))
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader title="Boutique Officielle" showBack />

      {/* Cart Button - Fixed */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetTrigger asChild>
          <button className="fixed top-4 right-4 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-[#C1070A] shadow-lg shadow-[#C1070A]/30">
            <ShoppingCart className="h-5 w-5 text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-[#C1070A] text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[85vh] bg-card border-t border-border rounded-t-3xl p-0" title="Panier">
          <div className="flex flex-col h-full">
            {/* Cart Header */}
            <div className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Panier ({cartCount})</h2>
                {cart.length > 0 && (
                  <button 
                    onClick={() => setCart([])}
                    className="text-xs text-[#C1070A]"
                  >
                    Vider le panier
                  </button>
                )}
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="h-16 w-16 text-white/20 mb-4" />
                  <p className="text-foreground/60">Votre panier est vide</p>
                  <p className="text-xs text-muted-foreground/70 mt-1">Ajoutez des articles pour continuer</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="premium-card rounded-xl p-3 flex gap-3">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover bg-muted"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-2">{item.name}</p>
                      {item.size && (
                        <p className="text-xs text-muted-foreground mt-0.5">Taille: {item.size}</p>
                      )}
                      <p className="text-sm font-bold text-[#C1070A] mt-1">{item.price} DNT</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button 
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="p-1 text-muted-foreground/70 hover:text-[#C1070A]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                          className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-medium text-foreground w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                          className="w-7 h-7 rounded-lg bg-muted flex items-center justify-center text-white"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-border bg-background/50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-foreground/60">Total</span>
                  <span className="text-xl font-bold text-white">{cartTotal} DNT</span>
                </div>
                <Link href="/shop/checkout">
                  <Button 
                    onClick={() => setIsCartOpen(false)}
                    className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#C1070A] to-[#951013] text-foreground text-base font-semibold"
                  >
                    Passer la commande
                    <ChevronRight className="h-5 w-5 ml-2" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>

      <div className="p-4">
        <Tabs defaultValue="shop">
          <TabsList className="grid w-full grid-cols-2 rounded-xl bg-muted p-1 h-11">
            <TabsTrigger 
              value="shop" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-1"
            >
              <ShoppingBag className="h-3 w-3" />
              Boutique
            </TabsTrigger>
            <TabsTrigger 
              value="tickets" 
              className="rounded-lg text-xs data-[state=active]:bg-[#C1070A] data-[state=active]:text-white flex items-center gap-1"
            >
              <Ticket className="h-3 w-3" />
              Billets
            </TabsTrigger>
          </TabsList>

          {/* SHOP TAB */}
          <TabsContent value="shop" className="mt-4 space-y-4">
            {/* Featured Banner */}
            <div className="premium-card rounded-xl p-4 flex items-center justify-between bg-gradient-to-r from-[#C1070A]/20 to-transparent border border-[#C1070A]/30">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C1070A]">
                  <Tag className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Collection Centenaire!</p>
                  <p className="text-[10px] text-muted-foreground">Édition limitée 2024/25</p>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-[#C1070A] text-white text-[10px] font-bold">
                -15%
              </div>
            </div>

            {/* Products Grid */}
            <motion.div 
              className="grid grid-cols-2 gap-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {products.map((product) => (
                <motion.div key={product.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    className="premium-card rounded-xl overflow-hidden"
                  >
                    <div className="relative aspect-square bg-gradient-to-b from-white/5 to-black">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain p-2"
                      />
                      {product.badge && (
                        <span className={`absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold ${
                          product.badge === "PROMO" ? "bg-green-500" :
                          product.badge === "BEST" ? "bg-yellow-500 text-black" :
                          "bg-[#C1070A]"
                        } text-white`}>
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-foreground line-clamp-2 min-h-[32px]">{product.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-1">{product.category}</p>
                      
                      {/* Price */}
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-base font-bold text-[#C1070A]">{product.price} DNT</span>
                        {product.originalPrice && (
                          <span className="text-[10px] text-muted-foreground/70 line-through">{product.originalPrice} DNT</span>
                        )}
                      </div>

                      {/* Size Selector */}
                      <div className="flex gap-1 mt-2">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => setSelectedSizes({ ...selectedSizes, [product.id]: size })}
                            className={`w-7 h-7 rounded text-[10px] font-medium transition-all ${
                              (selectedSizes[product.id] || product.sizes[1]) === size
                                ? "bg-[#C1070A] text-white"
                                : "bg-muted text-foreground/60 hover:bg-muted"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>

                      <Button 
                        onClick={() => addToCart(product)}
                        className="w-full mt-3 rounded-lg bg-[#C1070A] hover:bg-[#951013] h-9 text-xs font-medium"
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Ajouter au panier
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>

          {/* TICKETS TAB */}
          <TabsContent value="tickets" className="mt-4 space-y-3">
            <motion.div 
              className="space-y-3"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {tickets.map((ticket) => (
                <motion.div key={ticket.id} variants={staggerItem}>
                  <motion.div
                    variants={cardPress}
                    whileTap="tap"
                    className={`premium-card rounded-xl p-4 ${!ticket.available ? "opacity-60" : ""}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-[#C1070A] fill-[#C1070A]" />
                        <span className="text-sm font-semibold text-white">{ticket.match}</span>
                      </div>
                      {!ticket.available && (
                        <span className="px-2 py-0.5 rounded text-[10px] bg-muted text-muted-foreground">
                          Complet
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-xs text-foreground/60">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{ticket.date}</span>
                        <Clock className="h-3.5 w-3.5 ml-2" />
                        <span>{ticket.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-foreground/60">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{ticket.venue}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#C1070A]">À partir de {ticket.price} DNT</span>
                      <Button 
                        className={`rounded-lg h-8 text-xs ${
                          ticket.available 
                            ? "bg-[#C1070A] hover:bg-[#951013]" 
                            : "bg-muted text-muted-foreground"
                        }`}
                        disabled={!ticket.available}
                      >
                        {ticket.available ? "Acheter" : "Indisponible"}
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Added to Cart Toast */}
      <AnimatePresence>
        {showAddedToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-4 right-4 z-50"
          >
            <div className="bg-green-500 text-foreground rounded-2xl p-4 flex items-center gap-3 shadow-lg shadow-green-500/30">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Check className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm">Ajouté au panier!</p>
                <p className="text-xs text-white/80 line-clamp-1">{lastAddedItem}</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-white/20 text-xs font-medium"
              >
                Voir
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  )
}

