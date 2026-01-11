import { Bot, Send, Mic, HelpCircle, ShoppingCart, History, Radio } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BottomNav } from "@/components/bottom-nav"

export default function AssistantPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold">ESS AI Assistant</h1>
              <p className="text-xs text-muted-foreground">Always here to help</p>
            </div>
          </div>
          <Badge variant="outline" className="border-green-500 text-green-600">
            Online
          </Badge>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {/* Welcome Card */}
        <Card className="bg-gradient-to-br from-primary/5 to-transparent p-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <h2 className="mb-2 text-xl font-bold">مرحبا بك في مساعد ESS</h2>
          <p className="text-sm text-muted-foreground">
            I can help you with tickets, match info, club history, and more
          </p>
        </Card>

        {/* Quick Actions */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 text-center hover:bg-accent transition-colors cursor-pointer">
              <ShoppingCart className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium">Buy Tickets</p>
            </Card>
            <Card className="p-4 text-center hover:bg-accent transition-colors cursor-pointer">
              <Radio className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium">Watch Live</p>
            </Card>
            <Card className="p-4 text-center hover:bg-accent transition-colors cursor-pointer">
              <History className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium">Club History</p>
            </Card>
            <Card className="p-4 text-center hover:bg-accent transition-colors cursor-pointer">
              <HelpCircle className="mx-auto mb-2 h-6 w-6 text-primary" />
              <p className="text-sm font-medium">Help & FAQ</p>
            </Card>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-muted-foreground">Conversation</h3>

          {/* AI Message */}
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <Card className="flex-1 p-4 bg-muted/50">
              <p className="text-sm">
                Hello! I'm your ESS AI Assistant. Ask me anything about the club, matches, tickets, or history. How can
                I help you today?
              </p>
            </Card>
          </div>

          {/* Sample User Message */}
          <div className="flex gap-3 justify-end">
            <Card className="flex-1 max-w-[80%] p-4 bg-primary text-primary-foreground">
              <p className="text-sm">When is the next match?</p>
            </Card>
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary">
              <span className="text-sm font-bold">You</span>
            </div>
          </div>

          {/* AI Response */}
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
              <Bot className="h-4 w-4 text-primary" />
            </div>
            <Card className="flex-1 p-4 bg-muted/50">
              <p className="text-sm mb-3">
                The next match is <strong>ESS vs Club Africain</strong> on <strong>Saturday at 20:00</strong> at Stade
                Olympique de Sousse.
              </p>
              <Button size="sm" className="w-full">
                Buy Tickets Now
              </Button>
            </Card>
          </div>
        </div>

        {/* Suggested Questions */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-muted-foreground">Suggested Questions</h3>
          <div className="space-y-2">
            <Card className="p-3 cursor-pointer hover:bg-accent transition-colors">
              <p className="text-sm">What are the subscription benefits?</p>
            </Card>
            <Card className="p-3 cursor-pointer hover:bg-accent transition-colors">
              <p className="text-sm">Show me legendary ESS matches</p>
            </Card>
            <Card className="p-3 cursor-pointer hover:bg-accent transition-colors">
              <p className="text-sm">How many titles has ESS won?</p>
            </Card>
          </div>
        </div>
      </div>

      {/* Fixed Input */}
      <div className="fixed bottom-20 left-0 right-0 border-t border-border bg-card p-4">
        <div className="mx-auto max-w-[430px] flex gap-2">
          <Input placeholder="Ask me anything..." className="flex-1" />
          <Button size="icon" variant="outline">
            <Mic className="h-4 w-4" />
          </Button>
          <Button size="icon">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
