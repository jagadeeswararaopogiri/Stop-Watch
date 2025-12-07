import React, { useState, useEffect } from "react";

const Stop_Watch = () => {

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  const Time = () => {
    const hours = String(Math.floor(time / 3600)).padStart(2, "0");
    const minutes = String(Math.floor((time % 3600) / 60)).padStart(2, "0");
    const seconds = String(time % 60).padStart(2, "0");

    return `${hours}:${minutes}:${seconds}`;
  };

  return (
    <div className="min-h-screen bg-black grid place-items-center">

      <div className="flex flex-col items-center gap-6 text-white">

        <h1 className="text-6xl font-mono">{Time()}</h1>

        <div className="flex gap-4">
          <button onClick={() => setRunning(true)}
            className="px-4 py-2 bg-green-600 rounded-lg hover:bg-green-700"> START </button>

          <button onClick={() => setRunning(false)}
            className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700" > STOP </button>

          <button onClick={() => {setRunning(false); setTime(0);}}
            className="px-4 py-2 bg-orange-600 rounded-lg hover:bg-orange-700"> RESTART</button>
        </div>

      </div>
    </div>
  );
};

export default Stop_Watch;
