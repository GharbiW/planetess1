import { Check, Lock, Star, Trophy, Video, Headphones, MessageSquare, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/70 px-6 py-12">
        <div className="relative text-center">
          <Badge className="mb-4 bg-white/20 text-white">Premium Access</Badge>
          <h1 className="text-4xl font-bold text-white text-balance">Join the Red & White Family</h1>
          <p className="mx-auto mt-4 max-w-md text-white/90 text-pretty">
            Get unlimited access to exclusive content, live matches, and premium features
          </p>
        </div>
      </div>

      <div className="p-4 pb-8">
        {/* Stats Banner */}
        <Card className="mb-6 border-primary/20 p-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">12K+</p>
              <p className="text-xs text-muted-foreground">Subscribers</p>
            </div>
            <div>
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Star className="h-5 w-5 text-primary" />
              </div>
              <p className="mt-1 text-xs font-medium">4.9/5 Rating</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primary">500+</p>
              <p className="text-xs text-muted-foreground">Hours Content</p>
            </div>
          </div>
        </Card>

        {/* What You Get */}
        <div className="mb-8">
          <h2 className="mb-4 text-center text-2xl font-bold">What You Get</h2>
          <div className="space-y-3">
            <Card className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Live Match Streaming</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Watch all ESS matches live in HD. Multi-camera angles, instant replays, and exclusive commentary.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Exclusive Content</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Behind-the-scenes footage, training sessions, player interviews, and documentaries.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Premium Podcasts</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Access all podcast series including "Inside the Locker Room" and "Legends Talk".
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Live Chat Access</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Chat with thousands of fans during matches. Priority comments and reactions.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Early Access</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    First access to tickets, merchandise drops, and exclusive club events.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Pricing Plans */}
        <div className="mb-8">
          <h2 className="mb-6 text-center text-2xl font-bold">Choose Your Plan</h2>

          {/* Annual - Featured */}
          <Card className="mb-4 overflow-hidden border-2 border-primary">
            <div className="bg-gradient-to-r from-primary/10 to-transparent p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <Badge className="mb-2 bg-primary">Best Value - Save 25%</Badge>
                  <h3 className="text-2xl font-bold">Annual Pass</h3>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold">TND 299</p>
                  <p className="text-sm text-muted-foreground">~TND 25/month</p>
                </div>
              </div>

              <ul className="mb-6 space-y-3">
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>All live matches in HD</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>Unlimited exclusive content</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>All premium podcasts</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>Live chat priority</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>15% merchandise discount</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>Exclusive digital badge</span>
                </li>
              </ul>

              <Button size="lg" className="w-full">
                Subscribe Annual - TND 299
              </Button>
              <p className="mt-2 text-center text-xs text-muted-foreground">One-time payment • Cancel anytime</p>
            </div>
          </Card>

          {/* Monthly */}
          <Card className="overflow-hidden border-border">
            <div className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold">Monthly Pass</h3>
                  <p className="text-sm text-muted-foreground">Try it out</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold">TND 39</p>
                  <p className="text-sm text-muted-foreground">/month</p>
                </div>
              </div>

              <ul className="mb-6 space-y-3">
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>All live matches in HD</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>Unlimited exclusive content</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>All premium podcasts</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Check className="h-5 w-5 shrink-0 text-primary" />
                  <span>Live chat access</span>
                </li>
              </ul>

              <Button size="lg" variant="outline" className="w-full bg-transparent">
                Subscribe Monthly - TND 39
              </Button>
              <p className="mt-2 text-center text-xs text-muted-foreground">Billed monthly • Cancel anytime</p>
            </div>
          </Card>
        </div>

        {/* Free vs Premium Comparison */}
        <div className="mb-8">
          <h2 className="mb-4 text-center text-2xl font-bold">Free vs Premium</h2>
          <Card className="overflow-hidden">
            <div className="divide-y divide-border">
              <div className="grid grid-cols-3 gap-2 bg-muted/50 p-4">
                <div className="font-bold">Feature</div>
                <div className="text-center font-bold">Free</div>
                <div className="text-center font-bold">Premium</div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">Live Matches</div>
                <div className="text-center text-muted-foreground">Audio Only</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">Match Highlights</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">Exclusive Content</div>
                <div className="text-center text-muted-foreground">Limited</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">Podcasts</div>
                <div className="text-center text-muted-foreground">Free Episodes</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">Live Chat</div>
                <div className="text-center text-muted-foreground">Read Only</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 p-4">
                <div className="text-sm">HD Streaming</div>
                <div className="text-center text-muted-foreground">—</div>
                <div className="flex justify-center">
                  <Check className="h-5 w-5 text-primary" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* CTA */}
        <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent p-6 text-center">
          <Trophy className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h3 className="text-xl font-bold">Unlock the Full ESS Experience</h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground text-pretty">
            Join thousands of passionate fans who never miss a moment. Subscribe now and be part of every victory.
          </p>
          <Button size="lg" className="mt-6">
            Start Your Subscription
          </Button>
        </Card>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link href="/home">
            <Button variant="ghost">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
