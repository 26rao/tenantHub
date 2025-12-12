import { io } from 'socket.io-client';

// Get the Socket.IO server URL from environment or default to localhost
const SOCKET_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';

// Create socket instance with auto-connect disabled
export const socket = io(SOCKET_URL, {
    autoConnect: false,
    auth: (cb) => {
        const token = localStorage.getItem('token');
        cb({ token });
    }
});

// Connect to socket server
export const connectSocket = () => {
    if (!socket.connected) {
        socket.connect();
        console.log('🔌 Connecting to Socket.IO server...');
    }
};

// Disconnect from socket server
export const disconnectSocket = () => {
    if (socket.connected) {
        socket.disconnect();
        console.log('🔌 Disconnected from Socket.IO server');
    }
};

// Socket event listeners
socket.on('connect', () => {
    console.log('✅ Socket.IO connected:', socket.id);
});

socket.on('disconnect', () => {
    console.log('❌ Socket.IO disconnected');
});

socket.on('connect_error', (error) => {
    console.error('❌ Socket.IO connection error:', error.message);
});

export default socket;
