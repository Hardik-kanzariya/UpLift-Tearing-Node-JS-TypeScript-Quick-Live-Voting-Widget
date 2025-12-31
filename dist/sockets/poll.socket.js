import { Server } from "socket.io";
import {} from "../types/type.js";
import Poll from "../models/poll.model.js";
let io = null;
// Set the Socket.IO server instance
export const setIO = (serverInstance) => {
    io = serverInstance;
};
// Broadcast poll update to all connected clients
export const broadcastPollUpdate = (poll) => {
    if (io)
        io.emit("pollUpdated", poll);
};
// Setup Socket.IO event handlers
export const pollSocket = (serverInstance) => {
    setIO(serverInstance);
    // Handle socket connections
    serverInstance.on("connection", async (socket) => {
        console.log(`✅ User connected: ${socket.id}`);
        // Send current poll on connection
        const poll = await Poll.findOne({});
        if (poll)
            socket.emit("pollUpdated", poll);
        socket.on("disconnect", () => {
            console.log(`❌ User disconnected: ${socket.id}`);
        });
    });
};
//# sourceMappingURL=poll.socket.js.map