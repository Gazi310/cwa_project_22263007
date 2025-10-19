"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Lock, Clock, Lightbulb, Puzzle } from "lucide-react"

interface Puzzle {
  id: string
  title: string
  description: string
  answer: string
  hint: string
  solved: boolean
  attempts: number
  maxAttempts: number
  points: number
  difficulty?: "beginner" | "intermediate" | "hard"
}

export default function NewEscapeRoom() {
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "hard">("beginner")
  const [timeLeft, setTimeLeft] = useState(900) // 15 minutes
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [gameLost, setGameLost] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [selectedPuzzle, setSelectedPuzzle] = useState<string | null>(null)
  const [showHint, setShowHint] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [wrongAnswerFeedback, setWrongAnswerFeedback] = useState<string | null>(null)

  const allPuzzles: Puzzle[] = [
    {
      id: "1",
      title: "Riddle: What has keys but can't open locks?",
      description: "Think about something you use every day with a keyboard.",
      answer: "keyboard",
      hint: "It's part of a computer.",
      solved: false,
      attempts: 0,
      maxAttempts: 3,
      points: 20,
      difficulty: "beginner",
    },
    {
      id: "2",
      title: "Code: What is 2 + 2 * 2?",
      description: "Remember order of operations.",
      answer: "6",
      hint: "Multiplication before addition.",
      solved: false,
      attempts: 0,
      maxAttempts: 3,
      points: 15,
      difficulty: "beginner",
    },
    {
      id: "3",
      title: "Pattern: Complete the sequence 1, 3, 6, 10, ?",
      description: "Look at the differences between numbers.",
      answer: "15",
      hint: "These are triangular numbers.",
      solved: false,
      attempts: 0,
      maxAttempts: 3,
      points: 25,
      difficulty: "intermediate",
    },
    {
      id: "4",
      title: "Logic Puzzle: What comes next in the series: 2, 4, 8, 16, ?",
      description: "It's a doubling sequence.",
      answer: "32",
      hint: "Each number is multiplied by 2.",
      solved: false,
      attempts: 0,
      maxAttempts: 3,
      points: 30,
      difficulty: "intermediate",
    },
    {
      id: "5",
      title: "Hard Puzzle: Solve the cipher 'Uifsf jt b tfdsfu dpef'",
      description: "It's a Caesar cipher with a shift of 1.",
      answer: "There is a secret code",
      hint: "Shift each letter back by 1.",
      solved: false,
      attempts: 0,
      maxAttempts: 3,
      points: 40,
      difficulty: "hard",
    },
  ]

  const [puzzles, setPuzzles] = useState<Puzzle[]>([])


  useEffect(() => {
    if (gameStarted && !gameWon && !gameLost && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameLost(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameStarted, gameWon, gameLost, timeLeft])

  useEffect(() => {
    const solvedCount = puzzles.filter((p) => p.solved).length
    if (solvedCount === puzzles.length && gameStarted) {
      setGameWon(true)
    }
  }, [puzzles, gameStarted])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startGame = (selectedDifficulty: "beginner" | "intermediate" | "hard" = "beginner") => {
    setDifficulty(selectedDifficulty)
    setGameStarted(true)
    setGameWon(false)
    setGameLost(false)
    setTimeLeft(selectedDifficulty === "hard" ? 600 : selectedDifficulty === "intermediate" ? 750 : 900)
    setScore(0)
    setCurrentAnswer("")
    setSelectedPuzzle(null)
    setShowHint(null)
    setWrongAnswerFeedback(null)
    const filteredPuzzles = allPuzzles
      .filter((p) => {
        if (selectedDifficulty === "beginner") return p.difficulty === "beginner"
        if (selectedDifficulty === "intermediate") return p.difficulty !== "hard"
        return true
      })
      .map((p) => ({ ...p, solved: false, attempts: 0 }))
    setPuzzles(filteredPuzzles)
  }

  const resetGame = () => {
    setGameStarted(false)
    setGameWon(false)
    setGameLost(false)
    setTimeLeft(900)
    setScore(0)
    setCurrentAnswer("")
    setSelectedPuzzle(null)
    setShowHint(null)
    setWrongAnswerFeedback(null)
    setPuzzles((prev) => prev.map((p) => ({ ...p, solved: false, attempts: 0 })))
  }

  const selectPuzzle = (id: string) => {
    setSelectedPuzzle(id)
    setCurrentAnswer("")
    setShowHint(null)
    setWrongAnswerFeedback(null)
  }

  const submitAnswer = () => {
    if (!selectedPuzzle) return
    const puzzle = puzzles.find((p) => p.id === selectedPuzzle)
    if (!puzzle) return

    if (puzzle.solved) return

    setPuzzles((prev) =>
      prev.map((p) =>
        p.id === selectedPuzzle ? { ...p, attempts: p.attempts + 1 } : p,
      ),
    )

    if (currentAnswer.toLowerCase().trim() === puzzle.answer.toLowerCase()) {
      setPuzzles((prev) =>
        prev.map((p) =>
          p.id === selectedPuzzle ? { ...p, solved: true } : p,
        ),
      )
      setScore((prev) => prev + puzzle.points)
      setCurrentAnswer("")
      setSelectedPuzzle(null)
      setShowHint(null)
      setWrongAnswerFeedback(null)
    } else {
      const attemptsLeft = puzzle.maxAttempts - (puzzle.attempts + 1)
      setWrongAnswerFeedback(
        attemptsLeft > 0
          ? `Wrong answer! ${attemptsLeft} attempts remaining.`
          : "Maximum attempts reached for this puzzle.",
      )
      if (attemptsLeft <= 0) {
        setShowHint(null)
        setSelectedPuzzle(null)
      }
      setCurrentAnswer("")
    }
  }

  const toggleHint = () => {
    if (!selectedPuzzle) return
    setShowHint(showHint === selectedPuzzle ? null : selectedPuzzle)
  }

  if (!gameStarted) {
    return (
      <div className="escape-room-bg min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 p-6">
        <Card className="w-full max-w-md shadow-lg border border-indigo-300 bg-indigo-900/80 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-extrabold text-white flex items-center justify-center gap-3">
              <Lock className="text-yellow-400" size={48} />
              Escape Room Challenge
            </CardTitle>
            <CardDescription className="text-indigo-200 mt-2 text-lg">
              Try to solve all puzzles before time runs out!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button
              onClick={startGame}
              className="w-full bg-yellow-400 text-indigo-900 font-bold hover:bg-yellow-300 transition"
              size="lg"
            >
              Start Game
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameWon) {
    return (
      <div className="escape-room-bg min-h-screen flex items-center justify-center bg-gradient-to-r from-green-600 via-lime-600 to-green-500 p-6">
        <Card className="w-full max-w-md shadow-lg border border-lime-300 bg-lime-900/80 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-extrabold text-white flex items-center justify-center gap-3">
              🎉 Congratulations!
            </CardTitle>
            <CardDescription className="text-lime-200 mt-2 text-lg">
              You escaped with {formatTime(timeLeft)} remaining!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="text-3xl font-extrabold text-lime-300">Final Score: {score}</div>
            <Button
              onClick={resetGame}
              className="w-full bg-lime-400 text-lime-900 font-bold hover:bg-lime-300 transition"
              size="lg"
            >
              Play Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameLost) {
    return (
      <div className="escape-room-bg min-h-screen flex items-center justify-center bg-gradient-to-r from-red-700 via-rose-700 to-pink-700 p-6">
        <Card className="w-full max-w-md shadow-lg border border-rose-300 bg-rose-900/80 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-4xl font-extrabold text-white flex items-center justify-center gap-3">
              ⏰ Time's Up!
            </CardTitle>
            <CardDescription className="text-rose-200 mt-2 text-lg">
              You didn't escape in time...
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="text-3xl font-extrabold text-rose-300">Final Score: {score}</div>
            <Button onClick={resetGame} className="w-full" size="lg">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const selectedPuzzleData = puzzles.find((p) => p.id === selectedPuzzle)

  return (
    <div className="escape-room-bg min-h-screen p-6 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <h1 className="text-4xl font-extrabold flex items-center gap-3">
            <Lock size={48} className="text-yellow-400" />
            Escape Room Challenge
          </h1>
          <div className="flex items-center gap-6 text-xl font-mono">
            <Clock size={32} />
            <span>{formatTime(timeLeft)}</span>
            <Badge variant="secondary" className="text-lg font-semibold">
              Score: {score}
            </Badge>
          </div>
        </header>

        <Progress
          value={(puzzles.filter((p) => p.solved).length / puzzles.length) * 100}
          className="h-4 rounded-lg"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold border-b border-yellow-400 pb-2">Puzzles</h2>
            {puzzles.map((puzzle) => (
              <Card
                key={puzzle.id}
                className={`cursor-pointer transition-shadow duration-300 ${
                  puzzle.solved
                    ? "border-yellow-400 bg-yellow-900/30 shadow-lg"
                    : "hover:shadow-xl hover:border-yellow-300"
                }`}
                onClick={() => !puzzle.solved && selectPuzzle(puzzle.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Puzzle size={20} />
                    {puzzle.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-2">{puzzle.description}</p>
                  {puzzle.solved && (
                    <Badge variant="outline" className="text-yellow-400 font-semibold">
                      Solved
                    </Badge>
                  )}
                  {!puzzle.solved && puzzle.attempts > 0 && (
                    <p className="text-sm text-yellow-300">
                      Attempts: {puzzle.attempts} / {puzzle.maxAttempts}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </section>

          <section className="md:col-span-2 space-y-6">
            {selectedPuzzleData ? (
              <Card className="bg-yellow-900/20 border-yellow-400 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-3">
                    <Puzzle size={32} />
                    {selectedPuzzleData.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>{selectedPuzzleData.description}</p>
                  <Input
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Enter your answer"
                    onKeyDown={(e) => e.key === "Enter" && submitAnswer()}
                    className="text-black"
                  />
                  <div className="flex gap-4">
                    <Button onClick={submitAnswer} className="bg-yellow-400 text-indigo-900 font-bold hover:bg-yellow-300 transition">
                      Submit
                    </Button>
                    <Button
                      variant="outline"
                      onClick={toggleHint}
                      className="text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-indigo-900 transition"
                    >
                      {showHint === selectedPuzzle ? "Hide Hint" : "Show Hint"}
                    </Button>
                  </div>
                  {showHint === selectedPuzzle && (
                    <p className="text-yellow-300 italic mt-2">{selectedPuzzleData.hint}</p>
                  )}
                  {wrongAnswerFeedback && <p className="text-red-400 mt-2">{wrongAnswerFeedback}</p>}
                </CardContent>
              </Card>
            ) : (
              <div className="text-yellow-300 italic text-lg">Select a puzzle to start solving</div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
