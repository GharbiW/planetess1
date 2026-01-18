"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  CreditCard,
  Truck,
  MapPin,
  Phone,
  User,
  Mail,
  Check,
  ShieldCheck,
  Package,
  ChevronRight,
  Banknote,
  Smartphone
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Demo cart items (in real app, this would come from a cart context/store)
const demoCartItems = [
  { id: "1", name: "Maillot Home 2024/25 - Édition Centenaire", price: 129, image: "https://i.postimg.cc/zvcw4dSG/1.png", size: "L", quantity: 1 },
  { id: "4", name: "Survêtement Complet ESS", price: 199, image: "https://i.postimg.cc/158rDQsG/4.png", size: "M", quantity: 1 },
]

const paymentMethods = [
  { id: "card", name: "Carte bancaire", icon: CreditCard, description: "Visa, Mastercard" },
  { id: "cash", name: "Paiement à la livraison", icon: Banknote, description: "Espèces" },
  { id: "mobile", name: "D17 / Flouci", icon: Smartphone, description: "Paiement mobile" },
]

export default function CheckoutPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [selectedPayment, setSelectedPayment] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  })

  const subtotal = demoCartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 7
  const total = subtotal + shipping

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmitOrder = async () => {
    setIsProcessing(true)
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setOrderComplete(true)
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="h-12 w-12 text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold text-foreground mb-2">Commande confirmée!</h1>
          <p className="text-foreground/60 mb-2">Numéro de commande: #ESS-2026-{Math.floor(Math.random() * 10000)}</p>
          <p className="text-sm text-muted-foreground/70 mb-8">Vous recevrez un email de confirmation</p>
          
          <div className="premium-card rounded-2xl p-4 mb-6 text-left">
            <div className="flex items-center gap-3 mb-3">
              <Package className="h-5 w-5 text-[#C1070A]" />
              <span className="text-sm font-medium text-white">Livraison estimée</span>
            </div>
            <p className="text-lg font-bold text-white">3-5 jours ouvrables</p>
            <p className="text-xs text-muted-foreground">Suivi disponible par SMS</p>
          </div>

          <Button 
            onClick={() => router.push("/shop")}
            className="w-full h-14 rounded-2xl bg-[#C1070A] text-white text-base font-semibold"
          >
            Retour à la boutique
          </Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="flex items-center gap-3 p-4">
          <button 
            onClick={() => step > 1 ? setStep(step - 1) : router.back()}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Finaliser la commande</h1>
            <p className="text-[10px] text-muted-foreground">Étape {step} sur 3</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2 px-4 pb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div className={`flex-1 h-1 rounded-full transition-all ${
                s <= step ? "bg-[#C1070A]" : "bg-muted"
              }`} />
            </div>
          ))}
        </div>
      </header>

      <div className="p-4">
        <AnimatePresence mode="wait">
          {/* Step 1: Shipping Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#C1070A]/20 flex items-center justify-center">
                  <Truck className="h-5 w-5 text-[#C1070A]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Adresse de livraison</h2>
                  <p className="text-xs text-muted-foreground">Où souhaitez-vous recevoir votre commande?</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-foreground/60 mb-1.5 block">Prénom</label>
                  <Input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="Ahmed"
                    className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="text-xs text-foreground/60 mb-1.5 block">Nom</label>
                  <Input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Ben Ali"
                    className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-foreground/60 mb-1.5 block">Téléphone</label>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+216 XX XXX XXX"
                  className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="text-xs text-foreground/60 mb-1.5 block">Email</label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email@exemple.com"
                  className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="text-xs text-foreground/60 mb-1.5 block">Adresse complète</label>
                <Input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Rue, numéro, appartement..."
                  className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-foreground/60 mb-1.5 block">Ville</label>
                  <Input
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Sousse"
                    className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="text-xs text-foreground/60 mb-1.5 block">Code postal</label>
                  <Input
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="4000"
                    className="h-12 rounded-xl bg-muted border-border text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <Button 
                onClick={() => setStep(2)}
                className="w-full h-14 rounded-2xl bg-[#C1070A] text-white text-base font-semibold mt-6"
              >
                Continuer
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>
          )}

          {/* Step 2: Payment Method */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#C1070A]/20 flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-[#C1070A]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Mode de paiement</h2>
                  <p className="text-xs text-muted-foreground">Choisissez comment payer</p>
                </div>
              </div>

              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <button
                      key={method.id}
                      onClick={() => setSelectedPayment(method.id)}
                      className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                        selectedPayment === method.id
                          ? "bg-[#C1070A]/10 border-[#C1070A]"
                          : "bg-muted border-border hover:border-white/20"
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        selectedPayment === method.id ? "bg-[#C1070A]" : "bg-muted"
                      }`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-white">{method.name}</p>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedPayment === method.id
                          ? "border-[#C1070A] bg-[#C1070A]"
                          : "border-white/30"
                      }`}>
                        {selectedPayment === method.id && (
                          <Check className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Security Badge */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span className="text-xs text-green-400">Paiement sécurisé SSL</span>
              </div>

              <Button 
                onClick={() => setStep(3)}
                className="w-full h-14 rounded-2xl bg-[#C1070A] text-white text-base font-semibold mt-6"
              >
                Continuer
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#C1070A]/20 flex items-center justify-center">
                  <Package className="h-5 w-5 text-[#C1070A]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">Récapitulatif</h2>
                  <p className="text-xs text-muted-foreground">Vérifiez votre commande</p>
                </div>
              </div>

              {/* Order Items */}
              <div className="premium-card rounded-2xl p-4 space-y-3">
                <h3 className="text-xs font-medium text-foreground/60 uppercase">Articles ({demoCartItems.length})</h3>
                {demoCartItems.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img 
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover bg-muted"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-1">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Taille: {item.size} • Qté: {item.quantity}</p>
                      <p className="text-sm font-bold text-[#C1070A] mt-1">{item.price} DNT</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Shipping Address */}
              <div className="premium-card rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-medium text-foreground/60 uppercase">Livraison</h3>
                  <button onClick={() => setStep(1)} className="text-xs text-[#C1070A]">Modifier</button>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground/70 mt-0.5" />
                  <div>
                    <p className="text-sm text-white">{formData.firstName || "Ahmed"} {formData.lastName || "Ben Ali"}</p>
                    <p className="text-xs text-muted-foreground">{formData.address || "123 Rue Exemple"}, {formData.city || "Sousse"} {formData.postalCode || "4000"}</p>
                    <p className="text-xs text-muted-foreground">{formData.phone || "+216 XX XXX XXX"}</p>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="premium-card rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-medium text-foreground/60 uppercase">Paiement</h3>
                  <button onClick={() => setStep(2)} className="text-xs text-[#C1070A]">Modifier</button>
                </div>
                <div className="flex items-center gap-3">
                  {(() => {
                    const method = paymentMethods.find(m => m.id === selectedPayment)
                    const Icon = method?.icon || CreditCard
                    return (
                      <>
                        <Icon className="h-5 w-5 text-foreground/60" />
                        <span className="text-sm text-white">{method?.name}</span>
                      </>
                    )
                  })()}
                </div>
              </div>

              {/* Price Summary */}
              <div className="premium-card rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground/60">Sous-total</span>
                  <span className="text-sm text-white">{subtotal} DNT</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground/60">Livraison</span>
                  <span className="text-sm text-white">{shipping} DNT</span>
                </div>
                <div className="border-t border-border pt-3 flex items-center justify-between">
                  <span className="text-base font-semibold text-white">Total</span>
                  <span className="text-xl font-bold text-[#C1070A]">{total} DNT</span>
                </div>
              </div>

              <Button 
                onClick={handleSubmitOrder}
                disabled={isProcessing}
                className="w-full h-14 rounded-2xl bg-gradient-to-r from-[#C1070A] to-[#951013] text-foreground text-base font-semibold mt-4"
              >
                {isProcessing ? (
                  <>
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full mr-2"
                    />
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    Confirmer et payer {total} DNT
                  </>
                )}
              </Button>

              <p className="text-[10px] text-muted-foreground/70 text-center">
                En confirmant, vous acceptez nos conditions générales de vente
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

