import { io, Socket } from "socket.io-client";
import { isEmpty } from "./common";

let socket: Socket | null = null;
const parser = require("hunter-socket.io-parser");

export const resetSocket = () => {
  socket = null;
};

export const getSocketInstance = (token: string) => {
  if (isEmpty(token)) return;
  if (!socket || !socket?.connected) {
    socket = io("wss://api.classforme.edu.vn", {
      path: "/chat/ws",
      // transports: ["polling", "websocket"],
      transports: ["websocket"],
      transportOptions: {
        polling: {
          extraHeaders: { Authorization: `Bearer ${token}` },
        },
      },
      parser: parser,
      query: { token },
    });
  }

  return socket;
};
