import {WebSocketServer } from "ws";

const wss = new WebSocketServer ({ port: 8080 });

wss.on("connection", (ws) => {
  console.log("Client connected");

  const RandomPriceGen = () => {
    return (4000 + Math.random() * 100).toFixed(2);
  };

  const interval = setInterval(() => {
    const price = RandomPriceGen();
    ws.send(JSON.stringify({ price, time: new Date().toISOString() }));
  }, 3000);

  ws.on("close", () => {
    console.log("Client disconnected");
    clearInterval(interval);
  });
});
