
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
