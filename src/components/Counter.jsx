//import React from "react";
//import Welcome from "./Welcome.jsx";

function Counter({
  count,
  setCount,
  name,

  totalClicks,
  setTotalClicks,

  highestCount,
  setHighestCount,

  lowestCount,
  setLowestCount,

  lastAction,
  setLastAction,

  onExit,
}) {
  

  //Helper 1: Calculate New Count

  // Calculates the next counter value
// and prevents negative values
  /* 
emphasis:
          Counter must never go below zero.
*/
  const calculateNewCount = (currentCount, amount) => {
    return Math.max(0, currentCount + amount);
  };


  //Helper 2: Generate count Action Label - Create Label
  /* 
Purpose:

Convert

5  -> "+5"

-1 -> "-1"

*/
  const getActionLabel = (amount) => {
    return amount > 0 ? `+${amount}` : `${amount}`;
  };

  //Update Analytics Helper Function -  Update analytics

  const updateAnalytics = (newCount, action) => {
    
    setTotalClicks((prev) => prev + 1);

    setLastAction(action); //last counter clicked action. may be +1, -1, +5, reset, etc

    setHighestCount((prev) => Math.max(prev, newCount));

    setLowestCount((prev) => Math.min(prev, newCount));
  };



// Universal  Main Counter Controller  (countManager)
  // - Calculate New Count
  //- Get Action label
  //-Update Analytics

  const countManager = (amount) => {
    // - Calculate New Count
    setCount((prevCount) => {
      const newCount = calculateNewCount(prevCount, amount);

      //- Get Count Action label
      const actionLabel = getActionLabel(amount);

      //-Update Analytics
      updateAnalytics(newCount, actionLabel);

      return newCount;
    });
  };



  // Double Counter
  const doubleCount = () => {
    setCount((prevCount) => {
      const newCount = prevCount * 2;

      updateAnalytics(newCount, "Double");

      return newCount;
    });
  };

  // Half Counter
  const halfCount = () => {
    setCount((prevCount) => {
      const newCount = Math.floor(prevCount / 2);

      updateAnalytics(newCount, "Half");

      return newCount;
    });
  };

  //Reset Counter
  const resetCount = () => {
    setCount(0);

    setTotalClicks((prev) => prev + 1);

    setLastAction("Reset");
  };

  // Derived State
  const counterStatus = count % 2 === 0 ? "Even Number" : "Odd Number";

  return (
    <div className="container py-1">
      
      <div
        className="
          glass-card
          animate__animated
          animate__fadeInUp
        "
      >


        {/* Dashboard Heading */}

        <div className="text-center">
          <h1 className="display-5 fw-bold mb-2">Smart Counter Dashboard</h1>

          <div className=" text-danger-subtle text-center">
            <p className="lead">
              <span className="welcome-badge">
                Welcome, {name}
              </span>
            </p>

            <p className="fs-4">Feel free to explore my React Counter App</p>
          </div>
        </div>



        {/* Counter Display */}

        <div className="text-center mb-3">
          <h1 className="display-counter">{count}</h1>

          <h4
            className={
              counterStatus === "Even Number" ? "text-success fw-bold bg-light" : "text-dark min-vw-5 fw-bold bg-info-subtle"
            }
          >
            {counterStatus}
          </h4>
        </div>



        {/* Counter Controls */}

        <div className="row d-flex flex-wrap justify-content-center gap-3">
          <div className="col-auto">
            <button
              className="btn btn-success btn-lg"
              onClick={() => countManager(1)}
            >
              +1
            </button>
          </div>

          <div className="col-auto">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => countManager(5)}
            >
              +5
            </button>
          </div>

          <div className="col-auto">
            <button
              className="btn btn-danger btn-lg"
              onClick={() => countManager(-1)}
            >
              -1
            </button>
          </div>

          <div className="col-auto">
            <button
              className="btn btn-warning btn-lg"
              onClick={() => countManager(-5)}
            >
              -5
            </button>
          </div>

          <div className="col-auto">
            <button className="btn btn-info btn-lg" onClick={doubleCount}>
              Double
            </button>
          </div>

          <div className="col-auto">
            <button className="btn btn-secondary btn-lg" onClick={halfCount}>
              Half
            </button>
          </div>

          <div className="col-auto">
            <button className="btn btn-dark btn-lg" onClick={resetCount}>
              Reset
            </button>
          </div>
        </div>



        {/* Dashboard Cards - Analytics */}

        <div className="row g-3 mt-2">
          <div className="col-12 col-sm-6 col-md-3">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Visitor</h6>
              <p className="fw-bold mb-0">{name}</p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Current Count</h6>
              <p className="fw-bold mb-0">{count}</p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Highest Count</h6>
              <p className="fw-bold mb-0">{highestCount}</p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-3">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Lowest Count</h6>
              <p className="fw-bold mb-0">{lowestCount}</p>
            </div>
          </div>

        </div>

        <div className="row g-3 mt-3">
          <div className="col-12 col-sm-6 col-md-4">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Total Clicks</h6>
              <p className="fw-bold mb-0">{totalClicks}</p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Last Action</h6>
              <p className="fw-bold mb-0">{lastAction}</p>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4">
            <div className="info-card p-2 text-center h-100">
              <h6 className="mb-1 text-muted fw-bold">Status</h6>
              <p className="fw-bold mb-0">{counterStatus}</p>
            </div>
          </div>
        </div>




        {/* Counter  Exit Card Row - Centered */}

        <div className="row justify-content-center mt-1">
          <div className="col-md-4">
            <div className="text-center p-2 mt-2 h-100 bg-dark rounded-4">
              <h6 className="text-lead fw-bold">Exit Counter</h6>
              <button
                className="btn btn-outline-danger btn-sm  rounded-pill fw-bold  mt-1"
                onClick={onExit}
              >
                Quit App
              </button>
            </div>
          </div>
        </div>



      </div>


    </div>
  );
}

export default Counter;
