import { createContext, useContext } from "react";

export const ClerkConfigContext = createContext({ isConfigured: false });
export const AppContext = createContext(null);

export function useClerkConfig() {
  return useContext(ClerkConfigContext);
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}
