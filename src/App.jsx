import { useState } from "react";

function App() {
  const choices = ["🪨", "📄", "✂️"];

  const [player, setPlayer] = useState("");
  const [computer, setComputer] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [rounds, setRounds] = useState(0);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);

  const getComputerChoice = () => {
    return choices[Math.floor(Math.random() * 3)];
  };

  const getWinner = (p, c) => {
    if (p === c) return "draw";

    if (
      (p === "🪨" && c === "✂️") ||
      (p === "📄" && c === "🪨") ||
      (p === "✂️" && c === "📄")
    ) {
      return "player";
    }

    return "computer";
  };

  const handleClick = (choice) => {
    const comp = getComputerChoice();

    setPlayer(choice);
    setComputer(comp);
    setRounds((prev) => prev + 1);

    const winner = getWinner(choice, comp);

    let resultText = "";

    if (winner === "player") {
      setPlayerScore((prev) => prev + 1);
      setStreak((prev) => prev + 1);
      resultText = "You Win 🎉";
    } else if (winner === "computer") {
      setComputerScore((prev) => prev + 1);
      setStreak(0);
      resultText = "Computer Wins 🤖";
    } else {
      setStreak(0);
      resultText = "Draw 😐";
    }

    setResult(resultText);

    // Add to history (latest first)
    setHistory((prev) => [
      { player: choice, computer: comp, result: resultText },
      ...prev,
    ]);
  };

  const resetGame = () => {
    setPlayer("");
    setComputer("");
    setPlayerScore(0);
    setComputerScore(0);
    setRounds(0);
    setResult("");
    setHistory([]);
    setStreak(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Computer : You</h1>

      <h2>
        {computer} : {player}
      </h2>

      <h2>
        {computerScore} : {playerScore}
      </h2>

      <h3>Rounds: {rounds}</h3>
      <h3>🔥 Streak: {streak}</h3>

      <h3>{result}</h3>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => handleClick("🪨")}>🪨</button>
        <button onClick={() => handleClick("📄")}>📄</button>
        <button onClick={() => handleClick("✂️")}>✂️</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={resetGame}>Reset</button>
      </div>

      {/* Move History */}
      <div style={{ marginTop: "30px" }}>
        <h3>History</h3>
        {history.map((item, index) => (
          <div key={index}>
            {item.player} vs {item.computer} → {item.result}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;