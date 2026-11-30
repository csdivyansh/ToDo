import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Theme, type ThemeMode } from "@astryxdesign/core/theme";
import { defaultThemeSlug, themes } from "./astryx-themes";
import App from "./App.tsx";

const THEME_MODE_STORAGE_KEY = "todoThemeMode";

function getInitialThemeMode(): ThemeMode {
  const savedMode = localStorage.getItem(THEME_MODE_STORAGE_KEY);
  return savedMode === "light" || savedMode === "dark" ? savedMode : "system";
}

function ThemedApp() {
  const [mode, setMode] = useState<ThemeMode>(getInitialThemeMode);

  function handleThemeModeChange(nextMode: "light" | "dark"): void {
    localStorage.setItem(THEME_MODE_STORAGE_KEY, nextMode);
    setMode(nextMode);
  }

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <App onThemeModeChange={handleThemeModeChange} />
    </Theme>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemedApp />
  </StrictMode>
);
