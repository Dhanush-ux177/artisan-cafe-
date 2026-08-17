import React, { createContext, useContext } from 'react';

interface SocketContextType {
  socket: any | null; // placeholder for socket instance
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Minimal stub: provide `null` socket so components can import safely.
  // In production, initialize socket.io-client here and pass instance.
  const value: SocketContextType = { socket: null };

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};

export const useSocket = () => {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
};

export default SocketContext;
