import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider, useTheme } from "@heroui/react";
import HomePage from "@/pages/HomePage";
import NotFound from "@/components/NotFound";

function ThemeBootstrap() {
  // Mounting useTheme() once at the app root applies the dark theme to <html> before first paint-relevant renders.
  useTheme("dark");
  return null;
}

export default function App() {
  useEffect(() => {
    document.title = "Abhinav Elaveni — Full Stack Developer";
  }, []);

  return (
    <BrowserRouter>
      <ThemeBootstrap />
      <ToastProvider placement="bottom end" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
