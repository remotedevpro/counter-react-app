import { useState } from "react";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Welcome from "./components/Welcome.jsx";
import Greeting from "./components/Greeting.jsx";
import Counter from "./components/Counter.jsx";

// PARENT COMPONENT

function App() {
  const [screen, setScreen] = useState("welcome");

  const [name, setName] = useState("");

  const [count, setCount] = useState(0);

  const [totalClicks, setTotalClicks] = useState(0);

  const [highestCount, setHighestCount] = useState(0);

  const [lowestCount, setLowestCount] = useState(0);

  const [lastAction, setLastAction] = useState("None");

  const [error, setError] = useState("");

  //HELPER FUNCTIONS 1

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  //HELPER FUNCTIONS 2
  const handleContinue = () => {
    if (name.trim() === "") {
      setError("Please enter your name before continuing.");

      return;
    }

    setError("");

    setScreen("greeting");
  };

  //HELPER FUNCTIONS 3
  const proceedToCounter = () => {
    setScreen("counter");
  };

  //HELPER FUNCTIONS 4
  const resetAnalytics = () => {
    setCount(0);
    setTotalClicks(0);
    setHighestCount(0);
    setLowestCount(0);
    setLastAction("None");
  };

  //HELPER FUNCTIONS 5
  const handleRestart = () => {
    setName("");

    resetAnalytics();

    setError("");

    setScreen("welcome");
  };

  //HELPER FUNCTIONS 6
  // 1. Transition to Farewell Screen
  const handleExitCounter = () => {
    setScreen("farewell");
  };

  //JSX RENDERING

  return (
    <>
      <Header />

      {screen === "welcome" && (
        <Welcome
          name={name}
          setName={setName}
          handleContinue={handleContinue}
          handleNameChange={handleNameChange}
          error={error}
        />
      )}

      {screen === "greeting" && (
        <Greeting name={name} proceedToCounter={proceedToCounter} />
      )}

      {/* Conditionally render Counter only when active */}
      {screen === "counter" && (
        <Counter
          name={name}
          count={count}
          setCount={setCount}
          totalClicks={totalClicks}
          setTotalClicks={setTotalClicks}
          highestCount={highestCount}
          setHighestCount={setHighestCount}
          lowestCount={lowestCount}
          setLowestCount={setLowestCount}
          lastAction={lastAction}
          setLastAction={setLastAction}
          onExit={handleExitCounter}
        />
      )}

      {/* Farewell Screen */}
      {screen === "farewell" && (
        <div className="container py-5 text-center">
          <div className="glass-card animate__animated animate__fadeIn p-5">
            <h2 className="display-5 fw-bold mb-3">Thank you, {name}!</h2>
            <p className="lead fs-4 mb-4">
              Thank you for exploring my Counter App. Hope you had fun!
            </p>
            <button className="btn btn-primary btn-lg" onClick={handleRestart}>
              Start New Session
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

export default App;
