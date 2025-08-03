import { useEffect, useState } from "react";
import ChartRender from "./components/ChartRender";
import "./App.css";
const App = () => {
  const [charts, setCharts] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then(setCharts)
      .catch((err) => console.error("خطا در خواندن دیتا:", err));
  }, []);

  return (
    <div className="container">
      {charts.map((chart, index) => (
        <ChartRender key={index} chart={chart} />
      ))}
    </div>
  );
};

export default App;
