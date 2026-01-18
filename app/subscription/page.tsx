"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { 
  Check, 
  Star, 
  Crown, 
  Video, 
  Headphones, 
  MessageSquare, 
  Award,
  Zap,
  Shield,
  Gift
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { staggerContainer, staggerItem, cardPress } from "@/lib/animations"

const features = [
  { icon: Video, title: "Live Streaming", description: "Watch all matches live in HD" },
  { icon: Headphones, title: "Exclusive Audio", description: "Access all podcasts and shows" },
  { icon: MessageSquare, title: "VIP Chat", description: "Direct access to community leaders" },
  { icon: Award, title: "Rewards", description: "Earn double points on all activities" },
  { icon: Shield, title: "Ad-Free", description: "Enjoy the app without interruptions" },
  { icon: Gift, title: "Discounts", description: "15% off on all shop purchases" },
]

const plans = [
  { 
    id: "monthly", 
    name: "Monthly", 
    price: "9.99", 
    period: "/month",
    popular: false 
  },
  { 
    id: "annual", 
    name: "Annual", 
    price: "79.99", 
    period: "/year",
    popular: true,
    savings: "Save 33%"
  },
  { 
    id: "lifetime", 
    name: "Lifetime", 
    price: "199.99", 
    period: "one-time",
    popular: false 
  },
]

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Hero */}
      <div className="relative px-4 py-12 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#C1070A]/20 to-transparent" />
        <div className="relative">
          <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-[#C1070A] mb-4">
            <Crown className="h-8 w-8 text-white" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#C1070A]/20 text-[#C1070A] text-[10px] font-bold uppercase tracking-wider mb-4">
            Premium Access
          </span>
          <h1 className="text-2xl font-bold text-foreground mb-2">Join the Red & White Family</h1>
          <p className="text-sm text-foreground/60 max-w-xs mx-auto">
            Get unlimited access to exclusive content, live matches, and premium features
          </p>
        </div>
      </div>

      <motion.div 
        className="p-4 space-y-8"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Stats */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-xl font-bold text-[#C1070A]">12K+</p>
                <p className="text-[10px] text-muted-foreground">Subscribers</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-xl font-bold text-white">4.9</span>
                </div>
                <p className="text-[10px] text-muted-foreground">Rating</p>
              </div>
              <div>
                <p className="text-xl font-bold text-white">500+</p>
                <p className="text-[10px] text-muted-foreground">Hours Content</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div variants={staggerItem}>
          <h2 className="text-lg font-bold text-foreground text-center mb-4">What You Get</h2>
          <div className="grid grid-cols-2 gap-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="premium-card rounded-xl p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#C1070A]/20 mb-3">
                    <Icon className="h-5 w-5 text-[#C1070A]" />
                  </div>
                  <p className="text-xs font-semibold text-white">{feature.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{feature.description}</p>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Pricing Plans */}
        <motion.div variants={staggerItem}>
          <h2 className="text-lg font-bold text-foreground text-center mb-4">Choose Your Plan</h2>
          <div className="space-y-3">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={cardPress}
                whileTap="tap"
                className={`premium-card rounded-xl p-4 ${
                  plan.popular ? "ring-2 ring-[#C1070A]" : ""
                }`}
              >
                {plan.popular && (
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#C1070A] text-white">
                      MOST POPULAR
                    </span>
                    {plan.savings && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-green-500/20 text-green-400">
                        {plan.savings}
                      </span>
                    )}
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">{plan.name}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white">{plan.price}</span>
                      <span className="text-xs text-muted-foreground">TND {plan.period}</span>
                    </div>
                  </div>
                  <Button 
                    className={`rounded-xl ${
                      plan.popular 
                        ? "bg-[#C1070A] hover:bg-[#951013]" 
                        : "bg-muted hover:bg-white/20 text-white"
                    }`}
                  >
                    Select
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Guarantee */}
        <motion.div variants={staggerItem}>
          <div className="premium-card rounded-xl p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20">
              <Zap className="h-5 w-5 text-green-400" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-white">7-Day Free Trial</p>
              <p className="text-[10px] text-muted-foreground">Cancel anytime, no questions asked</p>
            </div>
          </div>
        </motion.div>

        {/* Back Link */}
        <div className="text-center">
          <Link href="/home" className="text-xs text-muted-foreground hover:text-white">
            Maybe later
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
