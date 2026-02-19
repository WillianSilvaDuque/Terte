"use client";

import { useState } from "react";
import { LoginScreen } from "@/components/login-screen";
import { SensitivityPanel } from "@/components/sensitivity-panel";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return <SensitivityPanel onLogout={() => setIsAuthenticated(false)} />;
}
