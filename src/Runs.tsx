import { useState } from "react";

export default function Runs() {
  const [runs, setRuns] = useState(0);

  const handleOneRuns = () => {
    setRuns(runs + 1);
  };
  const handleTwoRuns = () => {
    setRuns(runs + 1);
  };

  const handleFourRuns = () => {
    setRuns(runs + 4);
  };

  const handleSixRuns = () => {
    setRuns(runs + 6);
  };

  return (
    <div>
      <p>-----------------</p>
      <h2>Runs = {runs}</h2>
      <button onClick={handleOneRuns}>add 1</button>
      <button onClick={handleTwoRuns}>add 2</button>
      <button onClick={handleFourRuns}>add 4</button>
      <button onClick={handleSixRuns}>add 6</button>
    </div>
  );
}
