"use client"

import { useState } from "react"
import MultiplayerLobby from "@/components/MultiplayerLobby"
import MultiplayerEscapeRoom from "@/components/MultiplayerEscapeRoom"

export default function MultiplayerPage() {
  const [gameState, setGameState] = useState<"lobby" | "playing" | "results">("lobby")
  const [currentRoom, setCurrentRoom] = useState(null)
  const [currentPlayer, setCurrentPlayer] = useState(null)
  const [gameResults, setGameResults] = useState(null)

  const handleGameStart = (room: any, player: any) => {
    setCurrentRoom(room)
    setCurrentPlayer(player)
    setGameState("playing")
  }

  const handleGameEnd = (results: any) => {
    setGameResults(results)
    setGameState("results")
  }

  const returnToLobby = () => {
    setGameState("lobby")
    setCurrentRoom(null)
    setCurrentPlayer(null)
    setGameResults(null)
  }

  if (gameState === "playing" && currentRoom && currentPlayer) {
    return <MultiplayerEscapeRoom room={currentRoom} currentPlayer={currentPlayer} onGameEnd={handleGameEnd} />
  }

  return <MultiplayerLobby />
}
