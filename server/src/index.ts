import express from "express";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";

const app = express();
const server = createServer(app);

const PORT = 3000;
const WS_PORT = 3001;

//HTTP
app.get("/", (_req, res) => {
  res.send("Ludo Server is running!");
});

server.listen(PORT, () => {
  console.log(`HTTP Server: http://localhost:${PORT}`);
});

//WebSocket
const wss = new WebSocketServer({ port: WS_PORT });

wss.on("connection", (ws: WebSocket) => {
  console.log("Client connected");

  ws.send(
    JSON.stringify({
      type: "connected",
      message: "Ludo WebSocket Server",
    }),
  );

  ws.on("message", (data) => {
    const message = data.toString();

    console.log("Received:", message);

    //接続中の全クライアントに配信
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

console.log(`WebSocket Server: ws://localhost:${WS_PORT}`);
