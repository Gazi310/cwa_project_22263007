"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleNavigation = (path: string) => {
    router.push(path)
  }

  if (!mounted) {
    // Avoid hydration mismatch by rendering nothing until mounted
    return null
  }

  return (
    <>
      <header className="bg-gray-900 text-white flex justify-between items-center px-3" style={{ height: "60px" }}>
        <span className="font-bold">Student no: 22263007</span>

        {/* Theme Toggle Button */}
        <button
          aria-label="Toggle Dark Mode"
          type="button"
          className="ml-4 rounded p-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          {resolvedTheme === "dark" ? "🌞" : "🌙"}
        </button>

        {/* Hamburger  */}
        <button
          className="btn btn-dark text-4xl"
          onClick={() => setMenuOpen(true)}
          style={{
            visibility: menuOpen ? "hidden" : "visible",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ☰
        </button>
      </header>

      {/* Side Menu */}
      <div className={`side-menu ${menuOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setMenuOpen(false)}>
          ×
        </button>
        <ul className="nav flex-column text-white mt-4">
          <li className="nav-item">
            <a className="nav-link text-white" href="/">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="/about">
              About
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="/escape-room">
              Escape Room Game
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="#">
              Contact
            </a>
          </li>
        </ul>
      </div>

      {/* Bottom Navbar */}
      <div className="bottom_navbar bg-gray-600 text-white flex flex-col justify-center items-center w-full py-2">
        <nav>
          <ul className="list-none flex flex-row text-center m-0 p-0">
            <li>
              <button
                className="px-4 border-0 hover:bg-gray-500 transition-colors"
                onClick={() => handleNavigation("/")}
              >
                Tabs
              </button>
            </li>
            <li>
              <button className="px-4 border-0 hover:bg-gray-500 transition-colors">Pre-lab Questions</button>
            </li>
            <li>
              <button
                className="px-4 border-0 hover:bg-gray-500 transition-colors"
                onClick={() => handleNavigation("/escape-room")}
              >
                Escape Room
              </button>
            </li>
            <li>
              <button className="px-4 border-0 hover:bg-gray-500 transition-colors">Coding Races</button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Header
