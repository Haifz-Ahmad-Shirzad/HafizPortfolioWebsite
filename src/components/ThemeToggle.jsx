
// src/components/ThemeToggle.jsx
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="
      w-10 h-10
      rounded-xl
      glass-card
      flex
      items-center
      justify-center
      text-gray-400
      hover:text-neon
      transition-all
      "
    >
      {isDark ? (
        <Sun
          className="w-5 h-5"
          aria-hidden="true"
          focusable="false"
        />
      ) : (
        <Moon
          className="w-5 h-5"
          aria-hidden="true"
          focusable="false"
        />
      )}
    </button>
  );
};

export default ThemeToggle;
