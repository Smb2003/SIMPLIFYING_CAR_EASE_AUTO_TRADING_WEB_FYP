const {httpServer} = require('./http-server.js');
const {Server} = require('socket.io');
let ioInstance = null;
function initializeSocketServer() {
    if (ioInstance) return ioInstance;

    const io = new Server(httpServer, {
        path: '/socket.io', // for client connection
        cors: {
            origin: "*",
            methods: ["GET", "POST"]
        },
        pingTimeout: 60000,
        pinbackInterval: 30000,
        httpMaxBufferSize: 1e8 // 100 MB
    });

    io.on('connection', (socket) => {
        console.log(`New client connected: ${socket.id}`);
        
        
        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        })

    })

    if(!ioInstance) {
        console.log("Socket.io server initialized.");
        ioInstance = io;
    }
}

const getIO = () => {
    if (!ioInstance) {
        throw new Error("Socket.io server not initialized yet.");
    }
    return ioInstance;
}

module.exports = {initializeSocketServer, getIO};