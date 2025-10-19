"use client"
import { useState, useRef, useEffect } from "react"

const Main = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [boldActive, setBoldActive] = useState(false)

  // Tabs management
  const [tabs, setTabs] = useState<string[]>(["Tab 1"])
  const [activeTabIndex, setActiveTabIndex] = useState(0)
  const [tabContents, setTabContents] = useState<{ [key: number]: string }>({
    0: "",
  })
  const [animatedTabs, setAnimatedTabs] = useState<string[]>(["Tab 1"])

  // Renaming state
  const [renamingIndex, setRenamingIndex] = useState<number | null>(null)
  const [renameValue, setRenameValue] = useState("")

  const editorRef = useRef<HTMLDivElement>(null)

  const toggleTheme = () => setDarkMode(!darkMode)

  const addTab = () => {
    if (tabs.length >= 15) return
    const newIndex = tabs.length
    const newName = `Tab ${newIndex + 1}` // Default tab naming
    setTabs([...tabs, newName])
    setTabContents({ ...tabContents, [newIndex]: "" })
    setActiveTabIndex(newIndex)

    // Animate tab appearance
    setAnimatedTabs((prev) => [...prev, ""])
    setTimeout(() => {
      setAnimatedTabs((prev) => prev.map((t, i) => (i === newIndex ? newName : t)))
    }, 50)
  }

  const deleteTab = (index: number) => {
    if (tabs.length === 1) return
    const newTabs = tabs.filter((_, i) => i !== index)
    const newContents = { ...tabContents }
    delete newContents[index]
    const shiftedContents: { [key: number]: string } = {}
    newTabs.forEach((_, i) => {
      shiftedContents[i] = newContents[i] ?? ""
    })
    setTabs(newTabs)
    setAnimatedTabs(newTabs)
    setTabContents(shiftedContents)
    setActiveTabIndex(Math.max(0, activeTabIndex - 1))
  }

  const startRenaming = (index: number) => {
    setRenamingIndex(index)
    setRenameValue(tabs[index])
  }

  const handleRenameSubmit = (index: number) => {
    const newTabs = [...tabs]
    newTabs[index] = renameValue.trim() || newTabs[index]
    setTabs(newTabs)
    setAnimatedTabs(newTabs)
    setRenamingIndex(null)
  }

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = tabContents[activeTabIndex] || ""
    }
  }, [activeTabIndex]) // eslint-disable-line react-hooks/exhaustive-deps

  const makeBold = () => {
    document.execCommand("bold")
    setBoldActive(!boldActive)
    editorRef.current?.focus()
  }

  const generateHTML = () => {
    const content = tabContents[activeTabIndex] || ""
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${tabs[activeTabIndex]}</title>
</head>
<body style="font-family: Arial, sans-serif; padding: 1rem; background-color: ${darkMode ? "#111" : "#f9f9f9"}; color: ${darkMode ? "#f9f9f9" : "#111"};">

<h1 style="color: ${darkMode ? "#0ff" : "#06c"};">${tabs[activeTabIndex]}</h1>

<div style="background: gray; padding: 2px 4px; border-radius: 4px;">
  ${content}
</div>

<script>
  document.addEventListener("DOMContentLoaded", () => {
    alert("Page loaded!");
    const headings = document.querySelectorAll("h1");
    headings.forEach(h => {
      h.addEventListener("click", () => {
        alert("You clicked: " + h.innerText);
      });
    });
  });
</script>
</body>
</html>`
  }

  const copyCode = () => {
    navigator.clipboard.writeText(generateHTML())
    alert("Code copied to clipboard!")
  }

  const generateEscapeRoomTemplate = () => {
    const escapeRoomHTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Escape Room Template</title>
<style>
  body { font-family: Arial, sans-serif; background: #1a1a1a; color: #fff; margin: 0; padding: 20px; }
  .room { max-width: 800px; margin: 0 auto; background: #2a2a2a; padding: 20px; border-radius: 10px; }
  .timer { font-size: 24px; color: #ff6b6b; text-align: center; margin-bottom: 20px; }
  .puzzle { background: #3a3a3a; padding: 15px; margin: 10px 0; border-radius: 5px; }
  .hint-btn { background: #4ecdc4; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; }
</style>
</head>
<body>
<div class="room">
  <h1>🔐 Escape Room Challenge</h1>
  <div class="timer">⏰ Time Remaining: <span id="timer">10:00</span></div>
  
  <div class="puzzle">
    <h3>🔢 Code Puzzle</h3>
    <p>Enter the 4-digit code: <input type="text" maxlength="4" placeholder="0000"></p>
    <button class="hint-btn">💡 Hint</button>
  </div>
  
  <div class="puzzle">
    <h3>🧩 Pattern Puzzle</h3>
    <p>Click the squares in the correct order:</p>
    <div style="display: grid; grid-template-columns: repeat(3, 50px); gap: 5px;">
      <button style="width: 50px; height: 50px; background: #555;">1</button>
      <button style="width: 50px; height: 50px; background: #555;">2</button>
      <button style="width: 50px; height: 50px; background: #555;">3</button>
    </div>
  </div>
</div>

<script>
let timeLeft = 600; // 10 minutes
const timerElement = document.getElementById('timer');

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerElement.textContent = minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  
  if (timeLeft <= 0) {
    alert('Time is up! Game Over!');
    return;
  }
  
  timeLeft--;
  setTimeout(updateTimer, 1000);
}

updateTimer();
</script>
</body>
</html>`

    // Create new tab with escape room template
    const newIndex = tabs.length
    const newName = "Escape Room Template"
    setTabs([...tabs, newName])
    setTabContents({
      ...tabContents,
      [newIndex]: escapeRoomHTML
        .replace(/<!DOCTYPE html>[\s\S]*?<body[^>]*>/, "")
        .replace(/<\/body>[\s\S]*?<\/html>/, ""),
    })
    setActiveTabIndex(newIndex)
    setAnimatedTabs([...animatedTabs, newName])
  }

  return (
    <main
      className={`main flex flex-col p-3 ${darkMode ? "bg-black text-white" : "bg-gray-100 text-gray-900"}`}
      style={{ minHeight: "80vh" }}
    >
      {/* Header Bar */}
      <div className="flex justify-between items-center mb-3">
        <button
          onClick={generateEscapeRoomTemplate}
          className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded transition-colors"
        >
          🎮 Add Escape Room Template
        </button>
        <button onClick={toggleTheme} className="px-4 py-2 bg-gray-600 text-white rounded">
          {darkMode ? "☀️ Light Mode" : "🌑 Dark Mode"}
        </button>
      </div>

      {/* Main content */}
      <div
        className="flex flex-col md:flex-row justify-center items-stretch gap-3 flex-grow"
        style={{ overflow: "hidden" }}
      >
        {/* First container: Tabs */}
        <div
          className="first-container border rounded p-3 flex-1 flex flex-col"
          style={{ minWidth: "200px", overflowY: "auto" }}
        >
          <div className="flex flex-col">
            {animatedTabs.map((tab, index) => (
              <div
                key={index}
                className="flex mb-1 items-center"
                style={{
                  transition: "all 0.3s ease",
                  opacity: tab ? 1 : 0,
                  maxHeight: tab ? "50px" : 0,
                }}
              >
                {renamingIndex === index ? (
                  <input
                    type="text"
                    value={renameValue}
                    autoFocus
                    onChange={(e) => setRenameValue(e.target.value)}
                    onBlur={() => handleRenameSubmit(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleRenameSubmit(index)
                      if (e.key === "Escape") setRenamingIndex(null)
                    }}
                    className="flex-1 mr-1 px-2 py-1 border rounded"
                  />
                ) : (
                  <button
                    className={`flex-1 mr-1 px-2 py-1 rounded ${
                      activeTabIndex === index ? "bg-gray-900 text-white" : "bg-gray-200 text-gray-900"
                    }`}
                    onClick={() => {
                      if (activeTabIndex === index) {
                        startRenaming(index) // click active tab to rename
                      } else {
                        setActiveTabIndex(index) // click another tab to switch
                      }
                    }}
                  >
                    {tab || " "}
                  </button>
                )}
                <button className="px-2 py-1 bg-red-600 text-white rounded" onClick={() => deleteTab(index)}>
                  ×
                </button>
              </div>
            ))}
            <button className="px-2 py-1 bg-gray-600 text-white rounded mt-2" onClick={addTab}>
              + Add Tab
            </button>
          </div>
        </div>

        {/* Second container: Editor */}
        <div
          className="second-container border rounded p-3 flex-1 flex flex-col"
          style={{ minWidth: "280px", overflowY: "auto" }}
        >
          <div className="mb-2">
            <button
              className={`px-2 py-1 mr-2 rounded ${boldActive ? "bg-gray-900 text-white" : "bg-gray-600 text-white"}`}
              onClick={makeBold}
            >
              Bold
            </button>
          </div>
          <div
            ref={editorRef}
            contentEditable
            className="border p-2 flex-grow rounded"
            style={{ minHeight: "150px", width: "100%", overflowY: "auto" }}
            onInput={(e) => {
              setTabContents({
                ...tabContents,
                [activeTabIndex]: (e.target as HTMLDivElement).innerHTML,
              })
            }}
          />
        </div>

        {/* Third container: Code display */}
        <div
          className={`third-container border rounded p-3 flex-1 flex flex-col ${
            darkMode ? "bg-gray-900 text-gray-100 border-gray-300" : "bg-gray-100 text-gray-900 border-gray-900"
          }`}
          style={{ minWidth: "200px", overflowY: "auto" }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold">Code</span>
            <button
              className={`px-2 py-1 text-sm rounded ${darkMode ? "bg-gray-100 text-gray-900" : "bg-blue-600 text-white"}`}
              onClick={copyCode}
            >
              Copy
            </button>
          </div>
          <pre
            className={`flex-grow p-2 rounded ${darkMode ? "bg-black text-gray-100" : "bg-white text-gray-900"}`}
            style={{
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              overflowY: "auto",
            }}
          >
            {generateHTML()}
          </pre>
        </div>
      </div>
    </main>
  )
}

export default Main
