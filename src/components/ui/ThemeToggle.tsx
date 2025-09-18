import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const getInitialTheme = (): "light" | "dark" => {
  if (typeof window === "undefined") return "light";
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored as "light" | "dark";
  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState<"light" | "dark">(getInitialTheme());

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`relative w-12 h-7 rounded-full transition-colors duration-300
        focus:outline-none focus:ring-2 focus:ring-primary-400
        ${theme === "dark" ? "bg-purple-600/70" : "bg-sky-300/70"}`}
    >
      {/* Circle that slides left/right */}
      <span
        className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full flex items-center justify-center
                   bg-white dark:bg-neutral-900 shadow-md transform transition-transform duration-300`}
        style={{
          transform: theme === "dark" ? "translateX(20px)" : "translateX(0px)",
        }}
      >
        {theme === "dark" ? (
          <FiMoon className="w-4 h-4 text-yellow-300" />
        ) : (
          <FiSun className="w-4 h-4 text-yellow-500" />
        )}
      </span>
    </button>
  );
};

export default ThemeToggle;
