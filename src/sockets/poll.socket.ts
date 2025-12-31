import { Server } from "socket.io";
import  { type IPoll } from "../types/type.js";
import Poll from "../models/poll.model.js";

let io: Server | null = null;

// Set the Socket.IO server instance
export const setIO = (serverInstance: Server) => {
  io = serverInstance;
};

// Broadcast poll update to all connected clients
export const broadcastPollUpdate = (poll: IPoll) => {
  if (io) io.emit("pollUpdated", poll);
};

// Setup Socket.IO event handlers
export const pollSocket = (serverInstance: Server) => {
  setIO(serverInstance);

  // Handle socket connections
  serverInstance.on("connection", async (socket) => {
    console.log(`✅ User connected: ${socket.id}`);

    // Send current poll on connection
    const poll = await Poll.findOne({});
    if (poll) socket.emit("pollUpdated", poll);

    socket.on("disconnect", () => {
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });
};
