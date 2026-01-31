const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { createRoom } = require("./rooms");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("client"));

const room = createRoom();

io.on("connection", socket => {
  room.join(socket);

  socket.on("disconnect", () => {
    room.leave(socket);
  });
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
