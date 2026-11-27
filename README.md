# Calculator-React
# Ex04 Simple Calculator - React Project
## Date:27/11/2026
## Name : Aniruth S
## Reg No : 21222504020

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM

**App.css**
```css

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
  transition: background 0.3s, color 0.3s;
}

.app.dark {
  background: #101114;
  color: white;
}

.app.light {
  background: #f2f2f7;
  color: #171717;
}

.calculator-container {
  width: 100%;
  max-width: 650px;
  padding: 25px;
  border-radius: 28px;
  background: #1c1c1e;
  box-shadow: 0 20px 60px rgba(0,0,0,0.25);
}

.light .calculator-container {
  background: white;
  box-shadow: 0 15px 40px rgba(0,0,0,0.08);
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.top-bar h2 {
  font-size: 22px;
  font-weight: 600;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.icon-button {
  width: 42px;
  height: 42px;
  border: none;
  border-radius: 50%;
  background: #333336;
  color: white;
  font-size: 22px;
  cursor: pointer;
}

.light .icon-button {
  background: #eeeeef;
  color: #222;
}

.calculator-body {
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

.calculator-main {
  flex: 1;
  min-width: 0;
}

.display-area {
  min-height: 145px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  padding: 15px 5px 25px;
  overflow: hidden;
}

.expression {
  color: #999;
  font-size: 18px;
  min-height: 25px;
}

.display {
  width: 100%;
  text-align: right;
  font-size: clamp(38px, 8vw, 64px);
  font-weight: 300;
  letter-spacing: -2px;
  overflow: hidden;
  white-space: nowrap;
}

.keypad {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.key {
  aspect-ratio: 1;
  width: 100%;
  max-width: 75px;
  justify-self: center;
  border: none;
  border-radius: 50%;
  background: #333336;
  color: white;
  font-size: 25px;
  cursor: pointer;
  transition: transform 0.12s, filter 0.12s;
}

.key:hover {
  filter: brightness(1.2);
}

.key:active {
  transform: scale(0.91);
}

.key.utility {
  background: #a5a5a5;
  color: #111;
}

.key.operator {
  background: #ff9f0a;
  color: white;
}

.light .key:not(.operator):not(.utility) {
  background: #e5e5ea;
  color: #111;
}

.light .key.utility {
  background: #d1d1d6;
}

.light .key.operator {
  background: #ff9500;
  color: white;
}

.history-panel {
  width: 190px;
  max-height: 450px;
  overflow-y: auto;
  padding: 15px;
  border-radius: 18px;
  background: #29292c;
}

.light .history-panel {
  background: #f1f1f5;
}

.history-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 5px;
  margin-bottom: 18px;
}

.history-heading button,
.reuse-result {
  border: none;
  background: transparent;
  color: #ff9f0a;
  cursor: pointer;
}

.history-item {
  padding: 12px 0;
  border-bottom: 1px solid #555;
  overflow-wrap: anywhere;
}

.history-item p {
  color: #999;
  font-size: 13px;
  margin-bottom: 5px;
}

.history-item strong {
  font-size: 20px;
}

.reuse-result {
  display: block;
  margin-top: 8px;
  font-size: 12px;
}

.empty-history {
  color: #999;
  font-size: 13px;
}

footer {
  margin-top: 25px;
  text-align: center;
  color: #999;
  font-size: 12px;
}

@media (max-width: 550px) {
  .app {
    padding: 12px;
    align-items: flex-start;
  }

  .calculator-container {
    padding: 18px;
    margin-top: 20px;
  }

  .calculator-body {
    flex-direction: column;
  }

  .calculator-main {
    width: 100%;
  }

  .history-panel {
    width: 100%;
    max-height: 220px;
  }

  .keypad {
    gap: 10px;
  }

  .key {
    font-size: 22px;
  }
}
```

**App.jsx**
```jsx

import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);

  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [theme, setTheme] = useState("dark");

  const formatNumber = (number) => {
    if (!Number.isFinite(number)) return "Error";
    return String(Number(number.toPrecision(12)));
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return b === 0 ? "Error" : a / b;
      default: return b;
    }
  };

  const handleNumber = (value) => {
    if (display === "Error") {
      setDisplay(value === "." ? "0." : value);
      setWaiting(false);
      return;
    }

    if (waiting) {
      setDisplay(value === "." ? "0." : value);
      setWaiting(false);
      return;
    }

    if (value === "." && display.includes(".")) return;

    setDisplay(
      display === "0" && value !== "."
        ? value
        : display + value
    );
  };

  const handleOperator = (op) => {
    if (display === "Error") return;

    const inputValue = Number(display);

    if (operator && !waiting) {
      const result = calculate(previous, inputValue, operator);

      if (result === "Error") {
        setDisplay("Error");
        setPrevious(null);
        setOperator(null);
        setWaiting(true);
        return;
      }

      setDisplay(formatNumber(result));
      setPrevious(result);
    } else {
      setPrevious(inputValue);
    }

    setOperator(op);
    setWaiting(true);
  };

  const handleEquals = () => {
    if (operator === null || previous === null || waiting) return;

    const second = Number(display);
    const result = calculate(previous, second, operator);

    const expression =
      `${formatNumber(previous)} ${operator} ${formatNumber(second)}`;

    setHistory((old) => [
      {
        expression,
        result: result === "Error" ? "Error" : formatNumber(result),
        id: Date.now() + Math.random()
      },
      ...old
    ]);

    setDisplay(
      result === "Error" ? "Error" : formatNumber(result)
    );

    setPrevious(null);
    setOperator(null);
    setWaiting(true);
  };

  const clear = () => {
    setDisplay("0");
    setPrevious(null);
    setOperator(null);
    setWaiting(false);
  };

  const deleteLast = () => {
    if (waiting || display === "Error") return;

    setDisplay(
      display.length > 1 ? display.slice(0, -1) : "0"
    );
  };

  const percentage = () => {
    if (display === "Error") return;
    setDisplay(formatNumber(Number(display) / 100));
    setWaiting(false);
  };

  const toggleSign = () => {
    if (display === "Error" || display === "0") return;
    setDisplay(formatNumber(-Number(display)));
  };

  const handleButton = (value) => {
    if (/^[0-9.]$/.test(value)) {
      handleNumber(value);
    } else if (["+", "-", "*", "/"].includes(value)) {
      handleOperator(value);
    } else if (value === "=") {
      handleEquals();
    } else if (value === "AC") {
      clear();
    } else if (value === "DEL") {
      deleteLast();
    } else if (value === "%") {
      percentage();
    } else if (value === "±") {
      toggleSign();
    }
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key;

      if (/^[0-9.]$/.test(key)) {
        handleNumber(key);
      } else if (["+", "-", "*", "/"].includes(key)) {
        handleOperator(key);
      } else if (key === "Enter" || key === "=") {
        handleEquals();
      } else if (key === "Backspace") {
        deleteLast();
      } else if (key === "Escape") {
        clear();
      } else if (key === "%") {
        percentage();
      }

      if (
        /^[0-9.]$/.test(key) ||
        ["+", "-", "*", "/", "Enter", "=", "Backspace", "Escape", "%"].includes(key)
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  const buttons = [
    ["AC", "±", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["DEL", "0", ".", "="]
  ];

  return (
    <div className={`app ${theme}`}>
      <div className="calculator-container">

        <header className="top-bar">
          <h2>Calculator</h2>

          <div className="top-actions">
            <button
              className="icon-button"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              title="Change theme"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>

            <button
              className="icon-button"
              onClick={() => setShowHistory(!showHistory)}
              title="Calculation history"
            >
              ◷
            </button>
          </div>
        </header>

        <div className="calculator-body">
          <div className="calculator-main">

            <div className="display-area">
              <div className="expression">
                {previous !== null && operator
                  ? `${formatNumber(previous)} ${operator}`
                  : " "}
              </div>

              <div className="display">{display}</div>
            </div>

            <div className="keypad">
              {buttons.flat().map((btn) => (
                <button
                  key={btn}
                  className={`key ${
                    ["÷", "×", "-", "+", "="].includes(btn)
                      ? "operator"
                      : ["AC", "±", "%"].includes(btn)
                      ? "utility"
                      : ""
                  }`}
                  onClick={() =>
                    handleButton(
                      btn === "÷" ? "/" :
                      btn === "×" ? "*" : btn
                    )
                  }
                >
                  {btn}
                </button>
              ))}
            </div>
          </div>

          {showHistory && (
            <aside className="history-panel">
              <div className="history-heading">
                <h3>History</h3>
                <button onClick={() => setHistory([])}>
                  Clear
                </button>
              </div>

              {history.length === 0 ? (
                <p className="empty-history">
                  No calculations yet
                </p>
              ) : (
                history.map((item) => (
                  <div className="history-item" key={item.id}>
                    <p>{item.expression} =</p>
                    <strong>{item.result}</strong>
                    <button
                      className="reuse-result"
                      onClick={() => {
                        setDisplay(item.result);
                        setPrevious(null);
                        setOperator(null);
                        setWaiting(true);
                      }}
                    >
                      Use result
                    </button>
                  </div>
                ))
              )}
            </aside>
          )}

        </div>

        <footer>
          React Calculator · Made with React
        </footer>

      </div>
    </div>
  );
}

export default App;
```

**index.css**
```css

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
}

button {
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
```

## OUTPUT

![alt text](image.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
