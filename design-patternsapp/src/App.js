import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import "./App.css";
import Home from "./components/Home/Home";
import DesignPatternTable from "./components/Table/Table";
import Case from "./components/CaseStudies/Case";
import Quiz from "./components/Quiz/Quiz";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

function getInitialMode() {
  try {
    const savedMode = window.localStorage.getItem("designhub-theme");
    if (savedMode === "light" || savedMode === "dark") return savedMode;
  } catch (error) {
    // Storage can be unavailable in private browsing; fall back to the OS setting.
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function App() {
  const [mode, setMode] = useState(getInitialMode);
  const theme = useMemo(
    () => createTheme({
      palette: {
        mode,
        primary: { main: mode === "dark" ? "#a78bfa" : "#6845d8" },
        secondary: { main: mode === "dark" ? "#38bdf8" : "#087e8b" },
        background: {
          default: mode === "dark" ? "#10111a" : "#f7f7fb",
          paper: mode === "dark" ? "#191b27" : "#ffffff",
        },
      },
      typography: {
        fontFamily: '"DM Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        button: { textTransform: "none", fontWeight: 700 },
      },
      shape: { borderRadius: 14 },
    }),
    [mode]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    try {
      window.localStorage.setItem("designhub-theme", mode);
    } catch (error) {
      // Keep theme switching functional even when persistence is blocked.
    }
  }, [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <div className="app-shell">
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Header mode={mode} onToggleTheme={() => setMode((current) => current === "dark" ? "light" : "dark")} />
          <main id="main-content" className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/patterns" element={<DesignPatternTable />} />
              <Route path="/casestudy" element={<Case />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
