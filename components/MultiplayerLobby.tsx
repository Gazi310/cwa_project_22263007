"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Crown, Trophy, Clock, MessageCircle, Play, Eye } from "lucide-react"

interface Player {
  id: string
  name: string
  score: number
  isReady: boolean
  isHost: boolean
  avatar: string
}

interface Room {
  id: string
  name: string
  players: Player[]
  maxPlayers: number
  gameMode: "competitive" | "cooperative" | "speedrun"
  difficulty: "beginner" | "intermediate" | "expert"
  status: "waiting" | "playing" | "finished"
  createdAt: Date
}

interface LeaderboardEntry {
  rank: number
  playerName: string
  score: number
  time: number
  difficulty: string
  gameMode: string
  completedAt: Date
}

export default function MultiplayerLobby() {
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null)
  const [rooms, setRooms] = useState<Room[]>([])
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [playerName, setPlayerName] = useState("")
  const [roomName, setRoomName] = useState("")
  const [chatMessages, setChatMessages] = useState<
    Array<{ id: string; player: string; message: string; timestamp: Date }>
  >([])
  const [chatInput, setChatInput] = useState("")
  const [isConnected, setIsConnected] = useState(false)

  // Simulate WebSocket connection
  useEffect(() => {
    // Initialize mock data
    setLeaderboard([
      {
        rank: 1,
        playerName: "SpeedRunner_Pro",
        score: 485,
        time: 180,
        difficulty: "expert",
        gameMode: "speedrun",
        completedAt: new Date(Date.now() - 3600000),
      },
      {
        rank: 2,
        playerName: "PuzzleMaster",
        score: 470,
        time: 195,
        difficulty: "expert",
        gameMode: "competitive",
        completedAt: new Date(Date.now() - 7200000),
      },
      {
        rank: 3,
        playerName: "TeamPlayer",
        score: 445,
        time: 220,
        difficulty: "intermediate",
        gameMode: "cooperative",
        completedAt: new Date(Date.now() - 10800000),
      },
      {
        rank: 4,
        playerName: "QuickThinker",
        score: 420,
        time: 240,
        difficulty: "intermediate",
        gameMode: "competitive",
        completedAt: new Date(Date.now() - 14400000),
      },
      {
        rank: 5,
        playerName: "LogicLover",
        score: 395,
        time: 280,
        difficulty: "beginner",
        gameMode: "cooperative",
        completedAt: new Date(Date.now() - 18000000),
      },
    ])

    setRooms([
      {
        id: "room1",
        name: "Speed Challenge",
        players: [
          { id: "p1", name: "Alice", score: 0, isReady: true, isHost: true, avatar: "A" },
          { id: "p2", name: "Bob", score: 0, isReady: false, isHost: false, avatar: "B" },
        ],
        maxPlayers: 4,
        gameMode: "speedrun",
        difficulty: "intermediate",
        status: "waiting",
        createdAt: new Date(Date.now() - 300000),
      },
      {
        id: "room2",
        name: "Expert Puzzlers",
        players: [
          { id: "p3", name: "Charlie", score: 0, isReady: true, isHost: true, avatar: "C" },
          { id: "p4", name: "Diana", score: 0, isReady: true, isHost: false, avatar: "D" },
          { id: "p5", name: "Eve", score: 0, isReady: false, isHost: false, avatar: "E" },
        ],
        maxPlayers: 4,
        gameMode: "competitive",
        difficulty: "expert",
        status: "waiting",
        createdAt: new Date(Date.now() - 600000),
      },
    ])

    // Simulate connection
    setTimeout(() => setIsConnected(true), 1000)
  }, [])

  const joinRoom = (roomId: string) => {
    if (!currentPlayer) return

    const room = rooms.find((r) => r.id === roomId)
    if (!room || room.players.length >= room.maxPlayers) return

    const updatedRoom = {
      ...room,
      players: [...room.players, currentPlayer],
    }

    setRooms((prev) => prev.map((r) => (r.id === roomId ? updatedRoom : r)))
    setCurrentRoom(updatedRoom)

    // Add join message to chat
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        player: "System",
        message: `${currentPlayer.name} joined the room`,
        timestamp: new Date(),
      },
    ])
  }

  const createRoom = () => {
    if (!currentPlayer || !roomName.trim()) return

    const newRoom: Room = {
      id: `room_${Date.now()}`,
      name: roomName.trim(),
      players: [{ ...currentPlayer, isHost: true }],
      maxPlayers: 4,
      gameMode: "competitive",
      difficulty: "intermediate",
      status: "waiting",
      createdAt: new Date(),
    }

    setRooms((prev) => [...prev, newRoom])
    setCurrentRoom(newRoom)
    setRoomName("")
  }

  const leaveRoom = () => {
    if (!currentRoom || !currentPlayer) return

    const updatedRoom = {
      ...currentRoom,
      players: currentRoom.players.filter((p) => p.id !== currentPlayer.id),
    }

    if (updatedRoom.players.length === 0) {
      setRooms((prev) => prev.filter((r) => r.id !== currentRoom.id))
    } else {
      // Assign new host if current player was host
      if (currentPlayer.isHost && updatedRoom.players.length > 0) {
        updatedRoom.players[0].isHost = true
      }
      setRooms((prev) => prev.map((r) => (r.id === currentRoom.id ? updatedRoom : r)))
    }

    setCurrentRoom(null)
    setChatMessages([])
  }

  const toggleReady = () => {
    if (!currentRoom || !currentPlayer) return

    const updatedRoom = {
      ...currentRoom,
      players: currentRoom.players.map((p) => (p.id === currentPlayer.id ? { ...p, isReady: !p.isReady } : p)),
    }

    setCurrentRoom(updatedRoom)
    setRooms((prev) => prev.map((r) => (r.id === currentRoom.id ? updatedRoom : r)))
  }

  const sendChatMessage = () => {
    if (!chatInput.trim() || !currentPlayer) return

    const newMessage = {
      id: Date.now().toString(),
      player: currentPlayer.name,
      message: chatInput.trim(),
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, newMessage])
    setChatInput("")
  }

  const startGame = () => {
    if (!currentRoom || !currentPlayer?.isHost) return

    const allReady = currentRoom.players.every((p) => p.isReady)
    if (!allReady) return

    // Navigate to multiplayer game (would be implemented)
    console.log("[v0] Starting multiplayer game with room:", currentRoom)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getGameModeIcon = (mode: string) => {
    switch (mode) {
      case "speedrun":
        return <Clock className="h-4 w-4" />
      case "cooperative":
        return <Users className="h-4 w-4" />
      case "competitive":
        return <Trophy className="h-4 w-4" />
      default:
        return <Play className="h-4 w-4" />
    }
  }

  if (!currentPlayer) {
    return (
      <div className="escape-room-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold flex items-center justify-center gap-2">
              <Users className="h-6 w-6" />
              Join Multiplayer
            </CardTitle>
            <CardDescription>Enter your name to join the multiplayer lobby</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your player name..."
              onKeyPress={(e) =>
                e.key === "Enter" &&
                playerName.trim() &&
                setCurrentPlayer({
                  id: `player_${Date.now()}`,
                  name: playerName.trim(),
                  score: 0,
                  isReady: false,
                  isHost: false,
                  avatar: playerName.charAt(0).toUpperCase(),
                })
              }
            />
            <Button
              onClick={() =>
                playerName.trim() &&
                setCurrentPlayer({
                  id: `player_${Date.now()}`,
                  name: playerName.trim(),
                  score: 0,
                  isReady: false,
                  isHost: false,
                  avatar: playerName.charAt(0).toUpperCase(),
                })
              }
              className="w-full"
              disabled={!playerName.trim()}
            >
              Join Lobby
            </Button>
            <div className="text-center">
              <Badge variant={isConnected ? "default" : "secondary"}>
                {isConnected ? "Connected" : "Connecting..."}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (currentRoom) {
    return (
      <div className="escape-room-bg min-h-screen p-4">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Room Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Crown className="h-5 w-5" />
                    {currentRoom.name}
                  </CardTitle>
                  <CardDescription>
                    {currentRoom.gameMode} • {currentRoom.difficulty} • {currentRoom.players.length}/
                    {currentRoom.maxPlayers} players
                  </CardDescription>
                </div>
                <Button variant="outline" onClick={leaveRoom}>
                  Leave Room
                </Button>
              </div>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Players List */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Players</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {currentRoom.players.map((player) => (
                  <div key={player.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{player.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {player.name}
                          {player.isHost && <Crown className="h-4 w-4 text-yellow-500" />}
                        </div>
                        <div className="text-sm text-muted-foreground">Score: {player.score}</div>
                      </div>
                    </div>
                    <Badge variant={player.isReady ? "default" : "secondary"}>
                      {player.isReady ? "Ready" : "Not Ready"}
                    </Badge>
                  </div>
                ))}

                {/* Ready Button */}
                <div className="pt-4 border-t">
                  <Button
                    onClick={toggleReady}
                    variant={currentPlayer.isReady ? "secondary" : "default"}
                    className="w-full"
                  >
                    {currentPlayer.isReady ? "Not Ready" : "Ready Up"}
                  </Button>

                  {currentPlayer.isHost && (
                    <Button
                      onClick={startGame}
                      className="w-full mt-2"
                      disabled={!currentRoom.players.every((p) => p.isReady)}
                    >
                      Start Game
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Chat */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-64 overflow-y-auto space-y-2 p-2 bg-muted rounded-lg">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="text-sm">
                      <span className="font-medium text-primary">{msg.player}:</span> <span>{msg.message}</span>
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
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="escape-room-bg min-h-screen p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6" />
                  Multiplayer Lobby
                </CardTitle>
                <CardDescription>Welcome, {currentPlayer.name}!</CardDescription>
              </div>
              <Badge variant={isConnected ? "default" : "secondary"}>
                {isConnected ? "Connected" : "Connecting..."}
              </Badge>
            </div>
          </CardHeader>
        </Card>

        <Tabs defaultValue="rooms" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="rooms">Game Rooms</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          <TabsContent value="rooms" className="space-y-6">
            {/* Create Room */}
            <Card>
              <CardHeader>
                <CardTitle>Create New Room</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2">
                  <Input
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="Enter room name..."
                    onKeyPress={(e) => e.key === "Enter" && createRoom()}
                  />
                  <Button onClick={createRoom} disabled={!roomName.trim()}>
                    Create Room
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Available Rooms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rooms.map((room) => (
                <Card key={room.id} className="hover:border-primary transition-colors">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        {getGameModeIcon(room.gameMode)}
                        {room.name}
                      </CardTitle>
                      <Badge variant={room.status === "waiting" ? "default" : "secondary"}>{room.status}</Badge>
                    </div>
                    <CardDescription>
                      {room.gameMode} • {room.difficulty}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>
                        Players: {room.players.length}/{room.maxPlayers}
                      </span>
                      <span>Host: {room.players.find((p) => p.isHost)?.name}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => joinRoom(room.id)}
                        disabled={room.players.length >= room.maxPlayers || room.status !== "waiting"}
                        className="flex-1"
                      >
                        {room.players.length >= room.maxPlayers ? "Full" : "Join"}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-6 w-6" />
                  Global Leaderboard
                </CardTitle>
                <CardDescription>Top players across all game modes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((entry) => (
                    <div key={entry.rank} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                            entry.rank === 1
                              ? "bg-yellow-500 text-yellow-900"
                              : entry.rank === 2
                                ? "bg-gray-400 text-gray-900"
                                : entry.rank === 3
                                  ? "bg-amber-600 text-amber-900"
                                  : "bg-muted-foreground text-muted"
                          }`}
                        >
                          {entry.rank}
                        </div>
                        <div>
                          <div className="font-medium">{entry.playerName}</div>
                          <div className="text-sm text-muted-foreground">
                            {entry.gameMode} • {entry.difficulty}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{entry.score} pts</div>
                        <div className="text-sm text-muted-foreground">{formatTime(entry.time)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
