import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
export const io = new Server({
  cors: {
    origin: "*"
  }
}).listen(server);

const port = process.env.PORT || 4080;

app.use(express.json());

console.log(`Server started on port ${port}`);
server.listen(port);
