import Main from "../components/Main"
import GameStats from "../components/GameStats"

export default function Home() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4">
      <div className="flex-1">
        <Main />
      </div>
      <div className="lg:w-80">
        <GameStats />
      </div>
    </div>
  )
}
