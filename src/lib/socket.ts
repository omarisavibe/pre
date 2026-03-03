import { io } from 'socket.io-client';

// In development, the Vite dev server proxies WebSocket connections.
// In production, it connects to the same host.
export const socket = io();
