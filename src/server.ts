import "dotenv/config";
import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import dbconnect from "./config/db.config.js";
import { pollSocket } from "./sockets/poll.socket.js";
import pollRoutes from "./routes/poll.routes.js";
import userRoutes from "./routes/auth.route.js"
import cors from "cors";

const PORT = process.env.PORT || 9002; 

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "DELETE"],
  credentials: true,
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const server = createServer(app);

export const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] },
});

dbconnect();

app.use("/api",userRoutes)
app.use("/api", pollRoutes);

// Setup Socket.IO events
pollSocket(io);

app.get("/", (req, res) => {
  res.send("🚀 Backend running successfully!");
});

server.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
