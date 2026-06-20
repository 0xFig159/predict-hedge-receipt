import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

interface DemoContextValue {
  isDemo: boolean;
}

const DemoContext = createContext<DemoContextValue>({ isDemo: false });

export function DemoProvider({ children }: { children: ReactNode }) {
  const [isDemo, setIsDemo] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setIsDemo(params.get("demo") === "true");
  }, []);

  return (
    <DemoContext.Provider value={{ isDemo }}>{children}</DemoContext.Provider>
  );
}

export function useDemoMode() {
  return useContext(DemoContext);
}
