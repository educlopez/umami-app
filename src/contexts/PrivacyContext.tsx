import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { storage } from "@/src/lib/storage";

interface PrivacyContextType {
  privacyMode: boolean;
  setPrivacyMode: (enabled: boolean) => Promise<void>;
  maskValue: (value: string | number) => string;
}

const PrivacyContext = createContext<PrivacyContextType | null>(null);

export function PrivacyProvider({ children }: { children: ReactNode }) {
  const [privacyMode, setPrivacyModeState] = useState(false);

  useEffect(() => {
    storage.getPrivacyMode().then(setPrivacyModeState);
  }, []);

  const setPrivacyMode = useCallback(async (enabled: boolean) => {
    setPrivacyModeState(enabled);
    await storage.setPrivacyMode(enabled);
  }, []);

  const maskValue = useCallback((value: string | number): string => {
    if (!privacyMode) {
      return typeof value === "number" ? value.toLocaleString() : value;
    }
    // Replace with asterisks of similar length
    const str = typeof value === "number" ? value.toLocaleString() : value;
    return "•".repeat(Math.min(str.length, 6));
  }, [privacyMode]);

  return (
    <PrivacyContext.Provider value={{ privacyMode, setPrivacyMode, maskValue }}>
      {children}
    </PrivacyContext.Provider>
  );
}

export function usePrivacy() {
  const context = useContext(PrivacyContext);
  if (!context) {
    throw new Error("usePrivacy must be used within PrivacyProvider");
  }
  return context;
}
