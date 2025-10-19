"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Clock, Users, Trophy, CheckCircle, Crown, MessageCircle } from "lucide-react"

interface MultiplayerPlayer {
  id: string
  name: string
  score: number
  solvedPuzzles: string[]
  currentPuzzle: string | null
  isHost: boolean
  avatar: string
  status: "active" | "disconnected" | "finished"
}

interface GameRoom {
  id: string
  name: string
  players: MultiplayerPlayer[]
  gameMode: "competitive" | "cooperative" | "speedrun"
  difficulty: string
  timeLeft: number
  status: "playing" | "finished"
  winner?: string
}

export default function MultiplayerEscapeRoom({
  room,
  currentPlayer,
  onGameEnd,
}: {
  room: GameRoom
  currentPlayer: MultiplayerPlayer
  onGameEnd: (results: any) => void
}) {
  const [gameRoom, setGameRoom] = useState<GameRoom>(room)
  const [selectedPuzzle, setSelectedPuzzle] = useState<string | null>(null)
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [chatMessages, setChatMessages] = useState<
    Array<{ id: string; player: string; message: string; type: "chat" | "system" }>
  >([])
  const [chatInput, setChatInput] = useState("")
  const [showChat, setShowChat] = useState(false)

  // Sample puzzles for multiplayer
  const puzzles = [
    {
      id: "mp1",
      title: "Team Code",
      description: "Sum of digits equals 15: _ _ _ _",
      answer: "6432",
      points: 30,
    },
    {
      id: "mp2",
      title: "Logic Chain",
      description: "If A>B and B>C, and A=5, C=2, what is B?",
      answer: "3",
      points: 25,
    },
    {
      id: "mp3",
      title: "Pattern Puzzle",
      description: "Complete: 1, 4, 9, 16, ?",
      answer: "25",
      points: 35,
    },
    {
      id: "mp4",
      title: "Word Cipher",
      description: "ESCAPE backwards is?",
      answer: "epacse",
      points: 20,
    },
  ]

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (gameRoom.status === "playing" && gameRoom.timeLeft > 0) {
        setGameRoom((prev) => ({
          ...prev,
          timeLeft: prev.timeLeft - 1,
        }))
      } else if (gameRoom.timeLeft <= 0) {
        setGameRoom((prev) => ({ ...prev, status: "finished" }))
        onGameEnd({ reason: "timeout", room: gameRoom })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [gameRoom]) // Updated dependency array to include gameRoom

  const submitAnswer = () => {
    if (!selectedPuzzle || !currentAnswer.trim()) return

    const puzzle = puzzles.find((p) => p.id === selectedPuzzle)
    if (!puzzle) return

    const isCorrect = currentAnswer.toLowerCase().trim() === puzzle.answer.toLowerCase()

    if (isCorrect) {
      // Update player progress
      setGameRoom((prev) => ({
        ...prev,
        players: prev.players.map((p) =>
          p.id === currentPlayer.id
            ? {
                ...p,
                score: p.score + puzzle.points,
                solvedPuzzles: [...p.solvedPuzzles, selectedPuzzle],
                currentPuzzle: null,
              }
            : p,
        ),
      }))

      // Add system message
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          player: "System",
          message: `${currentPlayer.name} solved "${puzzle.title}"!`,
          type: "system",
        },
      ])

      setCurrentAnswer("")
      setSelectedPuzzle(null)

      // Check win condition
      const updatedPlayer = {
        ...currentPlayer,
        solvedPuzzles: [...currentPlayer.solvedPuzzles, selectedPuzzle],
      }

      if (gameRoom.gameMode === "competitive" && updatedPlayer.solvedPuzzles.length === puzzles.length) {
        setGameRoom((prev) => ({ ...prev, status: "finished", winner: currentPlayer.name }))
        onGameEnd({ reason: "victory", winner: currentPlayer.name, room: gameRoom })
      }
    } else {
      // Wrong answer feedback
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          player: "System",
          message: `${currentPlayer.name} got "${puzzle.title}" wrong`,
          type: "system",
        },
      ])
    }
  }

  const sendChatMessage = () => {
    if (!chatInput.trim()) return

    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        player: currentPlayer.name,
        message: chatInput.trim(),
        type: "chat",
      },
    ])
    setChatInput("")
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const getPlayerProgress = (player: MultiplayerPlayer) => {
    return (player.solvedPuzzles.length / puzzles.length) * 100
  }

  const sortedPlayers = [...gameRoom.players].sort((a, b) => b.score - a.score)

  return (
    <div className="escape-room-bg min-h-screen p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Game Header */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="h-6 w-6" />
                  {gameRoom.name}
                </h1>
                <Badge variant="secondary">{gameRoom.gameMode}</Badge>
                <Badge variant="outline">{gameRoom.difficulty}</Badge>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={() => setShowChat(!showChat)}>
                  <MessageCircle className="h-4 w-4 mr-1" />
                  Chat
                </Button>
                <div
                  className={`flex items-center gap-2 text-xl font-mono ${gameRoom.timeLeft < 60 ? "timer-critical" : ""}`}
                >
                  <Clock className="h-5 w-5" />
                  {formatTime(gameRoom.timeLeft)}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Players Sidebar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Players
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {sortedPlayers.map((player, index) => (
                <div key={player.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{player.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium flex items-center gap-1">
                          {index === 0 && <Crown className="h-3 w-3 text-yellow-500" />}
                          {player.name}
                          {player.isHost && (
                            <Badge variant="outline" className="text-xs">
                              Host
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">{player.score} pts</div>
                      </div>
                    </div>
                    <Badge variant={player.status === "active" ? "default" : "secondary"}>{player.status}</Badge>
                  </div>
                  <Progress value={getPlayerProgress(player)} className="h-2" />
                  <div className="text-xs text-muted-foreground">
                    {player.solvedPuzzles.length}/{puzzles.length} solved
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Main Game Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Puzzles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {puzzles.map((puzzle) => {
                const isSolved = currentPlayer.solvedPuzzles.includes(puzzle.id)
                const isSelected = selectedPuzzle === puzzle.id
                const solvedBy = gameRoom.players.filter((p) => p.solvedPuzzles.includes(puzzle.id))

                return (
                  <Card
                    key={puzzle.id}
                    className={`cursor-pointer transition-all ${
                      isSolved
                        ? "puzzle-solved border-accent bg-accent/10"
                        : isSelected
                          ? "border-primary"
                          : "hover:border-muted-foreground"
                    }`}
                    onClick={() => !isSolved && setSelectedPuzzle(puzzle.id)}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          {isSolved ? <CheckCircle className="h-5 w-5 text-accent" /> : <div className="h-5 w-5" />}
                          {puzzle.title}
                        </span>
                        <Badge variant={isSolved ? "default" : "outline"}>{puzzle.points} pts</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{puzzle.description}</p>

                      {solvedBy.length > 0 && (
                        <div className="mb-3">
                          <div className="text-xs text-muted-foreground mb-1">Solved by:</div>
                          <div className="flex gap-1">
                            {solvedBy.map((player) => (
                              <Badge key={player.id} variant="secondary" className="text-xs">
                                {player.name}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {isSelected && !isSolved && (
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <Input
                              value={currentAnswer}
                              onChange={(e) => setCurrentAnswer(e.target.value)}
                              placeholder="Enter your answer..."
                              onKeyPress={(e) => e.key === "Enter" && submitAnswer()}
                            />
                            <Button onClick={submitAnswer} size="sm">
                              Submit
                            </Button>
                          </div>
                        </div>
                      )}

                      {isSolved && <div className="text-accent font-medium">✓ Solved! Answer: {puzzle.answer}</div>}
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Chat Panel */}
            {showChat && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Team Chat
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-32 overflow-y-auto space-y-1 p-2 bg-muted rounded-lg">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className="text-sm">
                        <span
                          className={`font-medium ${msg.type === "system" ? "text-muted-foreground" : "text-primary"}`}
                        >
                          {msg.player}:
                        </span>{" "}
                        <span>{msg.message}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Type a message..."
                      onKeyPress={(e) => e.key === "Enter" && sendChatMessage()}
                    />
                    <Button onClick={sendChatMessage} size="sm">
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
