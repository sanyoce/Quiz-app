import { useState } from "react";
import { StartScreen } from "./pages/StartScreen";
import { Quiz } from "./pages/Quiz";
import { Results } from "./pages/Results";

function App() {
  const [screen, setScreen] = useState("start");
  const [score, setScore] = useState(0);

  function handleRestart() {
    setScore(0);
    setScreen("start");
  }

  console.log(score);
  return (
    <div className="bg-slate-900">
      {screen === "start" && <StartScreen onClick={() => setScreen("quiz")} />}

      {screen === "quiz" && (
        <Quiz onFinish={() => setScreen("results")} setScore={setScore} />
      )}

      {screen === "results" && (
        <Results onClick={handleRestart} score={score} />
      )}
    </div>
  );
}

export default App;
