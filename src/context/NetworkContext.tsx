import React, { createContext, useContext } from 'react';

const NetworkContext = createContext({ isOnline: true });

export const NetworkProvider = ({ children }: { children: React.ReactNode }) => {
  return <NetworkContext.Provider value={{ isOnline: true }}>{children}</NetworkContext.Provider>;
};

export const useNetworkContext = () => useContext(NetworkContext);
