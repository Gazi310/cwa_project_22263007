"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Key, Lock, Lightbulb, CheckCircle, AlertTriangle, Trophy, Star, Zap, Target, Brain } from "lucide-react"

interface Puzzle {
  id: string
  title: string
  description: string
  type: "code" | "riddle" | "pattern" | "math" | "logic" | "cipher" | "visual" | "sequence"
  answer: string
  hint: string
  solved: boolean
  points: number
  difficulty: "easy" | "medium" | "hard" | "expert"
  attempts: number
  maxAttempts: number
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  unlocked: boolean
  condition: (gameState: any) => boolean
}

export default function EscapeRoom() {
  const [timeLeft, setTimeLeft] = useState(900) // Increased to 15 minutes for more puzzles
  const [gameStarted, setGameStarted] = useState(false)
  const [gameWon, setGameWon] = useState(false)
  const [gameLost, setGameLost] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState("")
  const [selectedPuzzle, setSelectedPuzzle] = useState<string | null>(null)
  const [showHint, setShowHint] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [difficulty, setDifficulty] = useState<"beginner" | "intermediate" | "expert">("beginner")
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)
  const [wrongAnswerFeedback, setWrongAnswerFeedback] = useState<string | null>(null)
  const [gameState, setGameState] = useState<any>({})

  const [puzzles, setPuzzles] = useState<Puzzle[]>([
    {
      id: "1",
      title: "The Digital Lock",
      description: "A 4-digit code is needed. The sum of all digits equals 20, and each digit is different.",
      type: "code",
      answer: "2369",
      hint: "Try combinations where digits add to 20: 2+3+6+9 = 20",
      solved: false,
      points: 25,
      difficulty: "easy",
      attempts: 0,
      maxAttempts: 5,
    },
    {
      id: "2",
      title: "The Ancient Riddle",
      description: "I have keys but no locks. I have space but no room. You can enter but not go inside. What am I?",
      type: "riddle",
      answer: "keyboard",
      hint: "Think about something you use every day when working with computers...",
      solved: false,
      points: 20,
      difficulty: "easy",
      attempts: 0,
      maxAttempts: 3,
    },
    {
      id: "3",
      title: "Pattern Recognition",
      description: "Complete the sequence: 2, 6, 12, 20, 30, ?",
      type: "pattern",
      answer: "42",
      hint: "Look at the differences between consecutive numbers: 4, 6, 8, 10, ?",
      solved: false,
      points: 30,
      difficulty: "medium",
      attempts: 0,
      maxAttempts: 4,
    },
    {
      id: "4",
      title: "Mathematical Mystery",
      description: "If HTML = 8 + 20 + 13 + 12 = 53, what does CSS equal? (A=1, B=2, C=3...)",
      type: "math",
      answer: "37",
      hint: "C=3, S=19, S=19. So CSS = 3 + 19 + 19 = ?",
      solved: false,
      points: 35,
      difficulty: "medium",
      attempts: 0,
      maxAttempts: 4,
    },
    {
      id: "5",
      title: "Logic Gate Challenge",
      description: "If A=1, B=0, what is the output of: (A AND B) OR (NOT B)?",
      type: "logic",
      answer: "1",
      hint: "Work through each operation: (1 AND 0) = 0, (NOT 0) = 1, so 0 OR 1 = ?",
      solved: false,
      points: 40,
      difficulty: "hard",
      attempts: 0,
      maxAttempts: 3,
    },
    {
      id: "6",
      title: "Caesar's Secret",
      description: "Decode this message with a shift of 3: 'HVFDSH URRP'",
      type: "cipher",
      answer: "escape room",
      hint: "Each letter is shifted 3 positions forward in the alphabet. H→E, V→S...",
      solved: false,
      points: 45,
      difficulty: "hard",
      attempts: 0,
      maxAttempts: 3,
    },
    {
      id: "7",
      title: "Visual Pattern",
      description: "Count the triangles: △▲△▲△▲△▲ (How many triangles total?)",
      type: "visual",
      answer: "8",
      hint: "Count both the outlined triangles (△) and filled triangles (▲)",
      solved: false,
      points: 25,
      difficulty: "easy",
      attempts: 0,
      maxAttempts: 4,
    },
    {
      id: "8",
      title: "Fibonacci's Lock",
      description: "What's the 10th number in the Fibonacci sequence? (Starting with 0, 1, 1, 2, 3...)",
      type: "sequence",
      answer: "55",
      hint: "0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ?",
      solved: false,
      points: 50,
      difficulty: "expert",
      attempts: 0,
      maxAttempts: 2,
    },
  ])

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "first_solve",
      title: "First Steps",
      description: "Solve your first puzzle",
      icon: Star,
      unlocked: false,
      condition: (state) => state.solvedCount >= 1,
    },
    {
      id: "speed_demon",
      title: "Speed Demon",
      description: "Solve 3 puzzles in under 5 minutes",
      icon: Zap,
      unlocked: false,
      condition: (state) => state.solvedCount >= 3 && state.timeElapsed < 300,
    },
    {
      id: "perfectionist",
      title: "Perfectionist",
      description: "Solve all puzzles without using hints",
      icon: Target,
      unlocked: false,
      condition: (state) => state.solvedCount === state.totalPuzzles && state.hintsUsed === 0,
    },
    {
      id: "streak_master",
      title: "Streak Master",
      description: "Get 5 correct answers in a row",
      icon: Trophy,
      unlocked: false,
      condition: (state) => state.maxStreak >= 5,
    },
    {
      id: "brain_teaser",
      title: "Brain Teaser",
      description: "Complete all expert level puzzles",
      icon: Brain,
      unlocked: false,
      condition: (state) => state.expertSolved >= state.expertTotal,
    },
  ])

  useEffect(() => {
    if (gameStarted && !gameWon && !gameLost && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameLost(true)
            // Simulate game over sound
            console.log("[v0] Game over sound effect")
            return 0
          }
          // Warning sound at 1 minute
          if (prev === 60) {
            console.log("[v0] Warning sound effect")
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [gameStarted, gameWon, gameLost, timeLeft])

  useEffect(() => {
    const solvedCount = puzzles.filter((p) => p.solved).length
    const totalPuzzles = puzzles.length
    const expertPuzzles = puzzles.filter((p) => p.difficulty === "expert")
    const expertSolved = expertPuzzles.filter((p) => p.solved).length
    const hintsUsed = puzzles.filter((p) => showHint === p.id).length
    const timeElapsed = 900 - timeLeft

    const newGameState = {
      solvedCount,
      totalPuzzles,
      expertSolved,
      expertTotal: expertPuzzles.length,
      hintsUsed,
      timeElapsed,
      maxStreak,
    }
    setGameState(newGameState)

    // Check achievements
    setAchievements((prev) =>
      prev.map((achievement) => ({
        ...achievement,
        unlocked: achievement.unlocked || achievement.condition(newGameState),
      })),
    )

    if (solvedCount === totalPuzzles && gameStarted) {
      setGameWon(true)
      console.log("[v0] Victory sound effect")
    }
  }, [puzzles, gameStarted, timeLeft, maxStreak, showHint])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startGame = (selectedDifficulty: "beginner" | "intermediate" | "expert" = "beginner") => {
    setDifficulty(selectedDifficulty)
    setGameStarted(true)
    setTimeLeft(selectedDifficulty === "expert" ? 600 : selectedDifficulty === "intermediate" ? 750 : 900)
    setGameWon(false)
    setGameLost(false)
    setScore(0)
    setStreak(0)
    setMaxStreak(0)
    setWrongAnswerFeedback(null)

    // Filter puzzles based on difficulty
    const filteredPuzzles = puzzles.map((p) => ({ ...p, solved: false, attempts: 0 }))
    if (selectedDifficulty === "beginner") {
      setPuzzles(filteredPuzzles.filter((p) => ["easy", "medium"].includes(p.difficulty)))
    } else if (selectedDifficulty === "intermediate") {
      setPuzzles(filteredPuzzles.filter((p) => ["easy", "medium", "hard"].includes(p.difficulty)))
    } else {
      setPuzzles(filteredPuzzles)
    }

    setSelectedPuzzle(null)
    setShowHint(null)
    console.log("[v0] Game start sound effect")
  }

  const resetGame = () => {
    setGameStarted(false)
    setGameWon(false)
    setGameLost(false)
    setTimeLeft(900)
    setScore(0)
    setStreak(0)
    setMaxStreak(0)
    setCurrentAnswer("")
    setSelectedPuzzle(null)
    setShowHint(null)
    setWrongAnswerFeedback(null)
    setPuzzles((prev) => prev.map((p) => ({ ...p, solved: false, attempts: 0 })))
  }

  const submitAnswer = () => {
    if (!selectedPuzzle) return

    const puzzle = puzzles.find((p) => p.id === selectedPuzzle)
    if (!puzzle) return

    setPuzzles((prev) => prev.map((p) => (p.id === selectedPuzzle ? { ...p, attempts: p.attempts + 1 } : p)))

    if (currentAnswer.toLowerCase().trim() === puzzle.answer.toLowerCase()) {
      setPuzzles((prev) => prev.map((p) => (p.id === selectedPuzzle ? { ...p, solved: true } : p)))

      // Calculate bonus points based on attempts and time
      const timeBonus = timeLeft > 600 ? 10 : timeLeft > 300 ? 5 : 0
      const attemptBonus = Math.max(0, (puzzle.maxAttempts - puzzle.attempts) * 5)
      const totalPoints = puzzle.points + timeBonus + attemptBonus

      setScore((prev) => prev + totalPoints)
      setStreak((prev) => {
        const newStreak = prev + 1
        setMaxStreak((max) => Math.max(max, newStreak))
        return newStreak
      })

      setCurrentAnswer("")
      setSelectedPuzzle(null)
      setShowHint(null)
      setWrongAnswerFeedback(null)
      console.log("[v0] Success sound effect")
    } else {
      setStreak(0)
      const updatedAttempts = puzzle.attempts + 1
      if (updatedAttempts >= 2 && showHint !== puzzle.id) {
        setShowHint(puzzle.id)
      }

      setWrongAnswerFeedback(
        puzzle.attempts >= puzzle.maxAttempts
          ? "Maximum attempts reached! Try another puzzle."
          : updatedAttempts >= 2
            ? `Wrong answer! Hint is now available. ${puzzle.maxAttempts - updatedAttempts} attempts remaining.`
            : `Wrong answer! ${puzzle.maxAttempts - updatedAttempts} attempts remaining.`,
      )
      setCurrentAnswer("")
      console.log("[v0] Wrong answer sound effect")

      // Auto-hide feedback after 3 seconds
      setTimeout(() => setWrongAnswerFeedback(null), 3000)
    }
  }

  const selectPuzzle = (puzzleId: string) => {
    const puzzle = puzzles.find((p) => p.id === puzzleId)
    if (puzzle && puzzle.attempts >= puzzle.maxAttempts) return

    setSelectedPuzzle(puzzleId)
    setCurrentAnswer("")
    setShowHint(null)
    setWrongAnswerFeedback(null)
  }

  const toggleHint = (puzzleId: string) => {
    setShowHint(showHint === puzzleId ? null : puzzleId)
    if (showHint !== puzzleId) {
      // Deduct points for using hint
      setScore((prev) => Math.max(0, prev - 5))
    }
  }

  if (!gameStarted) {
    return (
      <div className="escape-room-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
              <Key className="h-8 w-8" />
              Enhanced Escape Room Challenge
            </CardTitle>
            <CardDescription>Choose your difficulty and solve puzzles to escape!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs defaultValue="beginner" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="beginner">Beginner</TabsTrigger>
                <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
                <TabsTrigger value="expert">Expert</TabsTrigger>
              </TabsList>

              <TabsContent value="beginner" className="space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Beginner Mode</h3>
                  <p className="text-sm text-muted-foreground">• 6 puzzles (Easy & Medium)</p>
                  <p className="text-sm text-muted-foreground">• 15 minutes on the clock</p>
                  <p className="text-sm text-muted-foreground">• Hints available</p>
                </div>
                <Button onClick={() => startGame("beginner")} className="w-full" size="lg">
                  Start Beginner Game
                </Button>
              </TabsContent>

              <TabsContent value="intermediate" className="space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Intermediate Mode</h3>
                  <p className="text-sm text-muted-foreground">• 7 puzzles (Easy, Medium & Hard)</p>
                  <p className="text-sm text-muted-foreground">• 12.5 minutes on the clock</p>
                  <p className="text-sm text-muted-foreground">• Limited hints</p>
                </div>
                <Button onClick={() => startGame("intermediate")} className="w-full" size="lg">
                  Start Intermediate Game
                </Button>
              </TabsContent>

              <TabsContent value="expert" className="space-y-4">
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Expert Mode</h3>
                  <p className="text-sm text-muted-foreground">• 8 puzzles (All difficulties)</p>
                  <p className="text-sm text-muted-foreground">• 10 minutes on the clock</p>
                  <p className="text-sm text-muted-foreground">• Hints cost points</p>
                </div>
                <Button onClick={() => startGame("expert")} className="w-full" size="lg">
                  Start Expert Game
                </Button>
              </TabsContent>
            </Tabs>

            {/* Achievement Preview */}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Achievements to Unlock:</h4>
              <div className="grid grid-cols-2 gap-2">
                {achievements.slice(0, 4).map((achievement) => (
                  <div key={achievement.id} className="flex items-center gap-2 text-sm">
                    <achievement.icon className="h-4 w-4" />
                    <span>{achievement.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameWon) {
    const unlockedAchievements = achievements.filter((a) => a.unlocked)
    const timeBonus = Math.floor(timeLeft / 10)
    const finalScore = score + timeBonus

    return (
      <div className="escape-room-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-accent flex items-center justify-center gap-2">
              <Trophy className="h-8 w-8" />
              Congratulations!
            </CardTitle>
            <CardDescription>You escaped with {formatTime(timeLeft)} remaining!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-2xl font-bold text-accent">Final Score</div>
                <div className="text-3xl font-bold">{finalScore}</div>
                <div className="text-sm text-muted-foreground">
                  Base: {score} + Time Bonus: {timeBonus}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-accent">Best Streak</div>
                <div className="text-3xl font-bold">{maxStreak}</div>
                <div className="text-sm text-muted-foreground">Correct answers in a row</div>
              </div>
            </div>

            {unlockedAchievements.length > 0 && (
              <div className="border-t pt-4">
                <h3 className="font-semibold mb-3">Achievements Unlocked!</h3>
                <div className="grid grid-cols-1 gap-2">
                  {unlockedAchievements.map((achievement) => (
                    <div key={achievement.id} className="flex items-center gap-3 p-2 bg-accent/10 rounded-lg">
                      <achievement.icon className="h-5 w-5 text-accent" />
                      <div className="text-left">
                        <div className="font-medium">{achievement.title}</div>
                        <div className="text-sm text-muted-foreground">{achievement.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button onClick={resetGame} className="w-full" size="lg">
              Play Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (gameLost) {
    return (
      <div className="escape-room-bg flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-destructive flex items-center justify-center gap-2">
              <AlertTriangle className="h-6 w-6" />
              Time's Up!
            </CardTitle>
            <CardDescription>You didn't escape in time...</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="space-y-2">
              <div className="text-lg">Final Score: {score} points</div>
              <div className="text-sm text-muted-foreground">
                Solved: {puzzles.filter((p) => p.solved).length} / {puzzles.length} puzzles
              </div>
              <div className="text-sm text-muted-foreground">Best Streak: {maxStreak}</div>
            </div>
            <Button onClick={resetGame} className="w-full">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const selectedPuzzleData = puzzles.find((p) => p.id === selectedPuzzle)
  const progress = (puzzles.filter((p) => p.solved).length / puzzles.length) * 100

  return (
    <div className="escape-room-bg min-h-screen p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Enhanced Header with Stats */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                  <Lock className="h-6 w-6" />
                  Escape Room - {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </h1>
                <Badge variant="secondary">Score: {score}</Badge>
                <Badge variant="outline">Streak: {streak}</Badge>
              </div>
              <div className={`flex items-center gap-2 text-xl font-mono ${timeLeft < 60 ? "timer-critical" : ""}`}>
                <Clock className="h-5 w-5" />
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>
                  Progress: {puzzles.filter((p) => p.solved).length} / {puzzles.length} puzzles
                </span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Wrong Answer Feedback */}
        {wrongAnswerFeedback && (
          <Card className="border-destructive bg-destructive/10">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                {wrongAnswerFeedback}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Enhanced Puzzles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {puzzles.map((puzzle) => {
            const isLocked = puzzle.attempts >= puzzle.maxAttempts
            const difficultyColors = {
              easy: "bg-green-500/10 border-green-500/20",
              medium: "bg-yellow-500/10 border-yellow-500/20",
              hard: "bg-orange-500/10 border-orange-500/20",
              expert: "bg-red-500/10 border-red-500/20",
            }

            return (
              <Card
                key={puzzle.id}
                className={`cursor-pointer transition-all ${
                  puzzle.solved
                    ? "puzzle-solved border-accent bg-accent/10"
                    : isLocked
                      ? "opacity-50 cursor-not-allowed"
                      : selectedPuzzle === puzzle.id
                        ? "border-primary"
                        : "hover:border-muted-foreground"
                } ${difficultyColors[puzzle.difficulty]}`}
                onClick={() => !puzzle.solved && !isLocked && selectPuzzle(puzzle.id)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      {puzzle.solved ? (
                        <CheckCircle className="h-5 w-5 text-accent" />
                      ) : isLocked ? (
                        <Lock className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <div className="h-5 w-5" />
                      )}
                      {puzzle.title}
                    </span>
                    <div className="flex gap-1">
                      <Badge variant={puzzle.solved ? "default" : "outline"}>{puzzle.points} pts</Badge>
                      <Badge variant="secondary" className="text-xs">
                        {puzzle.difficulty}
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{puzzle.description}</p>

                  {!isLocked && (
                    <div className="text-xs text-muted-foreground mb-2">
                      Attempts: {puzzle.attempts} / {puzzle.maxAttempts}
                    </div>
                  )}

                  {selectedPuzzle === puzzle.id && !puzzle.solved && !isLocked && (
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

                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => toggleHint(puzzle.id)}>
                          <Lightbulb className="h-4 w-4 mr-1" />
                          {showHint === puzzle.id ? "Hide" : "Show"} Hint
                          {difficulty === "expert" && " (-5 pts)"}
                        </Button>
                      </div>

                      {showHint === puzzle.id && (
                        <div className="p-3 bg-muted rounded-md border-l-4 border-primary">
                          <div className="flex items-start gap-2">
                            <Lightbulb className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-sm font-medium text-primary mb-1">Hint:</p>
                              <p className="text-sm">{puzzle.hint}</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {!showHint && puzzle.attempts >= 2 && (
                        <div className="text-xs text-muted-foreground">
                          💡 Hint available - click "Show Hint" button above
                        </div>
                      )}

                      {puzzle.attempts === 1 && !showHint && (
                        <div className="text-xs text-muted-foreground">
                          💡 Hint will be available after one more wrong attempt
                        </div>
                      )}
                    </div>
                  )}

                  {puzzle.solved && <div className="text-accent font-medium">✓ Solved! Answer: {puzzle.answer}</div>}

                  {isLocked && <div className="text-destructive font-medium text-sm">Maximum attempts reached</div>}
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Game Controls and Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between text-sm">
                <span>Game Controls</span>
                <Button variant="outline" size="sm" onClick={resetGame}>
                  Reset Game
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Achievements Unlocked:</span>
                  <span>
                    {achievements.filter((a) => a.unlocked).length} / {achievements.length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Best Streak:</span>
                  <span>{maxStreak}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
