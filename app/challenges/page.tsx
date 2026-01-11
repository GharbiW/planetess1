"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/lib/language-context"
import {
  Trophy,
  Zap,
  Target,
  Users,
  MessageCircle,
  Send,
  Star,
  Clock,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Flame,
  Gift,
  Brain,
  Gamepad2,
  TrendingUp,
  Crown,
  Medal,
  Sparkles,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

export default function ChallengesPage() {
  const { t, direction } = useLanguage()
  const ChevronIcon = direction === "rtl" ? ChevronLeft : ChevronRight
  const [activeTab, setActiveTab] = useState<"challenges" | "leaderboard" | "chat">("challenges")
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null)
  const [quizSubmitted, setQuizSubmitted] = useState(false)
  const [predictionTeam, setPredictionTeam] = useState<"ess" | "opponent" | "draw" | null>(null)
  const [chatMessage, setChatMessage] = useState("")
  const [selectedFormation, setSelectedFormation] = useState<number[]>([])

  const dailyChallenges = [
    {
      id: 1,
      type: "quiz",
      icon: Brain,
      title: t("historyQuiz"),
      description: t("quizDescription"),
      points: 50,
      timeLeft: "18h",
      completed: false,
    },
    {
      id: 2,
      type: "prediction",
      icon: Target,
      title: t("matchPrediction"),
      description: t("predictionDescription"),
      points: 100,
      timeLeft: "2h 15m",
      completed: false,
    },
    {
      id: 3,
      type: "formation",
      icon: Gamepad2,
      title: t("formationGame"),
      description: t("formationDescription"),
      points: 75,
      timeLeft: "18h",
      completed: true,
    },
  ]

  const quizQuestion = {
    question: t("quizQuestion1"),
    options: [
      { id: 1, text: t("quizOption1") },
      { id: 2, text: t("quizOption2") },
      { id: 3, text: t("quizOption3") },
      { id: 4, text: t("quizOption4") },
    ],
    correctAnswer: 2,
  }

  const leaderboard = [
    { rank: 1, name: "Ahmed_ESS", points: 2850, avatar: "A", streak: 15 },
    { rank: 2, name: "NejmFan2024", points: 2720, avatar: "N", streak: 12 },
    { rank: 3, name: "SousseFan", points: 2680, avatar: "S", streak: 10 },
    { rank: 4, name: "RedStar_TN", points: 2540, avatar: "R", streak: 8 },
    { rank: 5, name: "ESSLegend", points: 2490, avatar: "E", streak: 7 },
    { rank: 6, name: t("you"), points: 1850, avatar: "Y", streak: 5, isYou: true },
  ]

  const chatMessages = [
    { id: 1, user: "Ahmed_ESS", avatar: "A", message: t("chatMsg1"), time: "2m" },
    { id: 2, user: "NejmFan2024", avatar: "N", message: t("chatMsg2"), time: "5m" },
    { id: 3, user: "SousseFan", avatar: "S", message: t("chatMsg3"), time: "8m" },
  ]

  const players = [
    { id: 1, name: "Ben Ali", position: "GK" },
    { id: 2, name: "Sassi", position: "DEF" },
    { id: 3, name: "Mejri", position: "DEF" },
    { id: 4, name: "Chammam", position: "MID" },
    { id: 5, name: "Akaichi", position: "FWD" },
  ]

  const handleQuizSubmit = () => {
    setQuizSubmitted(true)
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatMessage("")
    }
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />
    return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 pb-24">
      <PageHeader title={t("dailyChallenges")} />

      {/* Daily Progress Banner */}
      <div className="mx-4 mt-4">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-r from-orange-500 to-red-500 p-4 text-white shadow-xl">
          <div className="absolute -end-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Flame className="h-6 w-6" />
                <span className="font-bold">
                  {t("dailyStreak")}: 5 {t("days")}
                </span>
              </div>
              <Badge className="bg-white/20 text-white border-0">
                <Zap className="h-3 w-3 me-1" />
                1,850 {t("fanPoints")}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>{t("todayProgress")}</span>
                <span>2/3 {t("completed")}</span>
              </div>
              <Progress value={66} className="h-2 bg-white/20" />
            </div>
            <p className="text-xs mt-2 opacity-80">
              <Gift className="h-3 w-3 inline me-1" />
              {t("completeAllBonus")}
            </p>
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="mx-4 mt-4 flex gap-2">
        {[
          { key: "challenges", label: t("challenges"), icon: Zap },
          { key: "leaderboard", label: t("leaderboard"), icon: Trophy },
          { key: "chat", label: t("groupChat"), icon: MessageCircle },
        ].map((tab) => (
          <Button
            key={tab.key}
            variant={activeTab === tab.key ? "default" : "outline"}
            className={`flex-1 rounded-xl ${activeTab === tab.key ? "shadow-lg" : ""}`}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
          >
            <tab.icon className="h-4 w-4 me-1" />
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Challenges Tab */}
      {activeTab === "challenges" && (
        <div className="mx-4 mt-4 space-y-4">
          {/* Challenge Cards */}
          {dailyChallenges.map((challenge) => (
            <Card
              key={challenge.id}
              className={`interactive-card border-0 p-4 shadow-sm ${challenge.completed ? "opacity-60" : ""}`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                    challenge.completed ? "bg-emerald-100" : "bg-primary/10"
                  }`}
                >
                  {challenge.completed ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <challenge.icon className="h-6 w-6 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold">{challenge.title}</h3>
                    {challenge.completed && (
                      <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                        {t("done")}
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{challenge.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge variant="outline" className="rounded-lg">
                      <Star className="h-3 w-3 me-1 text-yellow-500 fill-yellow-500" />+{challenge.points} {t("points")}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {challenge.timeLeft}
                    </span>
                  </div>
                </div>
                <ChevronIcon className="h-5 w-5 text-muted-foreground" />
              </div>
            </Card>
          ))}

          {/* Quiz Section */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
              <Brain className="h-4 w-4" />
              {t("todayQuiz")}
            </h2>
            <Card className="border-0 p-4 shadow-sm">
              <p className="font-bold text-lg mb-4">{quizQuestion.question}</p>
              <div className="space-y-2">
                {quizQuestion.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => !quizSubmitted && setSelectedQuizAnswer(option.id)}
                    disabled={quizSubmitted}
                    className={`w-full text-start p-3 rounded-xl border-2 transition-all ${
                      quizSubmitted
                        ? option.id === quizQuestion.correctAnswer
                          ? "border-emerald-500 bg-emerald-50"
                          : option.id === selectedQuizAnswer
                            ? "border-red-500 bg-red-50"
                            : "border-border"
                        : selectedQuizAnswer === option.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={quizSubmitted && option.id === quizQuestion.correctAnswer ? "font-semibold" : ""}
                      >
                        {option.text}
                      </span>
                      {quizSubmitted &&
                        (option.id === quizQuestion.correctAnswer ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : option.id === selectedQuizAnswer ? (
                          <XCircle className="h-5 w-5 text-red-500" />
                        ) : null)}
                    </div>
                  </button>
                ))}
              </div>
              {!quizSubmitted ? (
                <Button
                  className="w-full mt-4 rounded-xl"
                  disabled={selectedQuizAnswer === null}
                  onClick={handleQuizSubmit}
                >
                  {t("submitAnswer")}
                </Button>
              ) : (
                <div
                  className={`mt-4 p-3 rounded-xl ${
                    selectedQuizAnswer === quizQuestion.correctAnswer
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <p className="font-semibold flex items-center gap-2">
                    {selectedQuizAnswer === quizQuestion.correctAnswer ? (
                      <>
                        <CheckCircle2 className="h-5 w-5" />
                        {t("correct")} +50 {t("points")}!
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5" />
                        {t("incorrect")}
                      </>
                    )}
                  </p>
                </div>
              )}
            </Card>
          </div>

          {/* Match Prediction Section */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
              <Target className="h-4 w-4" />
              {t("matchPrediction")}
            </h2>
            <Card className="border-0 p-4 shadow-sm">
              <div className="text-center mb-4">
                <Badge className="bg-primary/10 text-primary border-0 mb-2">
                  <Clock className="h-3 w-3 me-1" />
                  {t("kickoffIn")} 2h 15m
                </Badge>
                <div className="flex items-center justify-center gap-6 mt-3">
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-2">
                      <Star className="h-8 w-8 text-white fill-white" />
                    </div>
                    <p className="font-bold">ESS</p>
                  </div>
                  <span className="text-2xl font-bold text-muted-foreground">VS</span>
                  <div className="text-center">
                    <div className="h-16 w-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl font-bold text-white">CA</span>
                    </div>
                    <p className="font-bold">CA</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center mb-4">{t("whoWins")}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: "ess", label: "ESS", multiplier: "x1.5" },
                  { key: "draw", label: t("draw"), multiplier: "x2.0" },
                  { key: "opponent", label: "CA", multiplier: "x3.0" },
                ].map((option) => (
                  <Button
                    key={option.key}
                    variant={predictionTeam === option.key ? "default" : "outline"}
                    className={`h-auto py-3 rounded-xl flex-col ${predictionTeam === option.key ? "shadow-lg" : ""}`}
                    onClick={() => setPredictionTeam(option.key as typeof predictionTeam)}
                  >
                    <span className="font-bold">{option.label}</span>
                    <span className="text-xs opacity-70">{option.multiplier}</span>
                  </Button>
                ))}
              </div>
              <Button className="w-full mt-4 rounded-xl" disabled={!predictionTeam}>
                <Sparkles className="h-4 w-4 me-2" />
                {t("confirmPrediction")} (+100 {t("points")})
              </Button>
            </Card>
          </div>

          {/* Formation Mini-Game */}
          <div className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
              <Gamepad2 className="h-4 w-4" />
              {t("formationGame")}
            </h2>
            <Card className="border-0 p-4 shadow-sm">
              <p className="text-sm text-muted-foreground mb-4">{t("formationInstructions")}</p>
              <div className="relative bg-emerald-600 rounded-xl p-4 aspect-[3/4] mb-4">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 border-2 border-white/30 rounded-full" />
                </div>
                <div className="absolute top-4 start-1/2 -translate-x-1/2 w-20 h-8 border-2 border-white/30 rounded-b-xl" />
                <div className="absolute bottom-4 start-1/2 -translate-x-1/2 w-20 h-8 border-2 border-white/30 rounded-t-xl" />

                {/* Player positions indicator */}
                <div className="relative h-full flex flex-col justify-between py-4">
                  <div className="flex justify-center">
                    <div className="h-8 w-8 rounded-full bg-white/90 flex items-center justify-center text-xs font-bold text-emerald-700">
                      GK
                    </div>
                  </div>
                  <div className="flex justify-around px-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          selectedFormation.includes(i) ? "bg-primary text-white" : "bg-white/50 text-emerald-800"
                        }`}
                        onClick={() =>
                          setSelectedFormation((prev) =>
                            prev.includes(i) ? prev.filter((p) => p !== i) : [...prev, i],
                          )
                        }
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-around px-8">
                    {[5, 6, 7].map((i) => (
                      <div
                        key={i}
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          selectedFormation.includes(i) ? "bg-primary text-white" : "bg-white/50 text-emerald-800"
                        }`}
                        onClick={() =>
                          setSelectedFormation((prev) =>
                            prev.includes(i) ? prev.filter((p) => p !== i) : [...prev, i],
                          )
                        }
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-around px-12">
                    {[8, 9, 10].map((i) => (
                      <div
                        key={i}
                        className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          selectedFormation.includes(i) ? "bg-primary text-white" : "bg-white/50 text-emerald-800"
                        }`}
                        onClick={() =>
                          setSelectedFormation((prev) =>
                            prev.includes(i) ? prev.filter((p) => p !== i) : [...prev, i],
                          )
                        }
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <Button className="w-full rounded-xl">
                {t("submitFormation")} (+75 {t("points")})
              </Button>
            </Card>
          </div>
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === "leaderboard" && (
        <div className="mx-4 mt-4 space-y-4">
          {/* Quick Link to Full Leaderboard */}
          <Link href="/leaderboard">
            <Card className="interactive-card border-0 p-4 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer group bg-gradient-to-r from-primary/10 to-amber-500/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-md group-hover:scale-110 transition-transform">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base group-hover:text-primary transition-colors">Classements Complets</h3>
                    <p className="text-sm text-muted-foreground">Voir tous les classements et statistiques</p>
                  </div>
                </div>
                <ChevronIcon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>
          {/* Top 3 Podium */}
          <Card className="border-0 p-4 shadow-sm">
            <h3 className="font-bold mb-4 text-center">{t("topFans")}</h3>
            <div className="flex items-end justify-center gap-4">
              {/* 2nd Place */}
              <div className="text-center">
                <Avatar className="h-14 w-14 mx-auto border-4 border-gray-300">
                  <AvatarFallback className="bg-gray-100">N</AvatarFallback>
                </Avatar>
                <div className="mt-2 bg-gray-100 rounded-t-xl px-4 py-6">
                  <Medal className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold">NejmFan</p>
                  <p className="text-sm font-bold">2,720</p>
                </div>
              </div>
              {/* 1st Place */}
              <div className="text-center -mt-4">
                <div className="relative">
                  <Avatar className="h-16 w-16 mx-auto border-4 border-yellow-400">
                    <AvatarFallback className="bg-yellow-100">A</AvatarFallback>
                  </Avatar>
                  <Crown className="h-6 w-6 text-yellow-500 absolute -top-3 start-1/2 -translate-x-1/2" />
                </div>
                <div className="mt-2 bg-yellow-50 rounded-t-xl px-4 py-8">
                  <Trophy className="h-6 w-6 text-yellow-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold">Ahmed_ESS</p>
                  <p className="text-lg font-bold">2,850</p>
                </div>
              </div>
              {/* 3rd Place */}
              <div className="text-center">
                <Avatar className="h-14 w-14 mx-auto border-4 border-amber-600">
                  <AvatarFallback className="bg-amber-100">S</AvatarFallback>
                </Avatar>
                <div className="mt-2 bg-amber-50 rounded-t-xl px-4 py-5">
                  <Medal className="h-5 w-5 text-amber-600 mx-auto mb-1" />
                  <p className="text-xs font-semibold">SousseFan</p>
                  <p className="text-sm font-bold">2,680</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Full Leaderboard */}
          <div className="space-y-2">
            {leaderboard.slice(3).map((user) => (
              <Card
                key={user.rank}
                className={`border-0 p-4 shadow-sm ${user.isYou ? "ring-2 ring-primary bg-primary/5" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 text-center">{getRankIcon(user.rank)}</div>
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className={user.isYou ? "bg-primary text-white" : "bg-secondary"}>
                      {user.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">
                      {user.name}
                      {user.isYou && (
                        <Badge className="ms-2 bg-primary/20 text-primary border-0 text-xs">{t("you")}</Badge>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Flame className="h-3 w-3 text-orange-500" />
                      {user.streak} {t("dayStreak")}
                    </p>
                  </div>
                  <div className="text-end">
                    <p className="font-bold">{user.points.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{t("fanPoints")}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Your Stats */}
          <Card className="border-0 p-4 shadow-sm bg-gradient-to-r from-primary/5 to-primary/10">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              {t("yourStats")}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-background rounded-xl">
                <p className="text-2xl font-bold text-primary">42</p>
                <p className="text-xs text-muted-foreground">{t("quizzesWon")}</p>
              </div>
              <div className="text-center p-3 bg-background rounded-xl">
                <p className="text-2xl font-bold text-emerald-500">78%</p>
                <p className="text-xs text-muted-foreground">{t("accuracy")}</p>
              </div>
              <div className="text-center p-3 bg-background rounded-xl">
                <p className="text-2xl font-bold text-orange-500">5</p>
                <p className="text-xs text-muted-foreground">{t("dayStreak")}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Group Chat Tab */}
      {activeTab === "chat" && (
        <div className="mx-4 mt-4 flex flex-col h-[calc(100vh-280px)]">
          <Card className="border-0 shadow-sm flex-1 flex flex-col overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 border-b bg-secondary/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{t("challengeChat")}</span>
                </div>
                <Badge variant="outline" className="rounded-lg">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 me-1 animate-pulse" />
                  156 {t("online")}
                </Badge>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="flex items-start gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">{msg.avatar}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{msg.user}</span>
                      <span className="text-xs text-muted-foreground">{msg.time}</span>
                    </div>
                    <p className="text-sm mt-1 bg-secondary/50 p-2 rounded-xl rounded-ts-none inline-block">
                      {msg.message}
                    </p>
                  </div>
                </div>
              ))}

              {/* System Message */}
              <div className="text-center py-2">
                <Badge variant="outline" className="rounded-full text-xs">
                  <Sparkles className="h-3 w-3 me-1" />
                  {t("newQuizAvailable")}
                </Badge>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t bg-background">
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder={t("typeMessage")}
                  className="rounded-xl"
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button size="icon" className="rounded-xl shrink-0" onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
