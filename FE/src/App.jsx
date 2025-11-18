import { useEffect } from "react";
import { usePriceStore } from "./store/priceStore";
import PriceCard from "./Components/PriceCard";

function App() {
  const setPrice = usePriceStore((state) => state.setPrice);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setPrice(data);
    };

    return () => ws.close();
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Live Gold Price Tracker</h1>
      <PriceCard />
    </div>
  );
}

export default App;
