const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Yon patisipan konekte:", socket.id);

  socket.on("join-demo", () => {
    socket.emit("demo-status", {
      message: "Ou konekte nan demonstrasyon XIO."
    });
  });

  socket.on("end-demo", () => {
    socket.emit("demo-status", {
      message: "Sesyon an fini."
    });
  });
});

server.listen(process.env.PORT || 3000, () => {
  console.log("XIO WEB ACCESS ready");
});
