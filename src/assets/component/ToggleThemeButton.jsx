import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";
import styles from "./ToggleThemeButton.module.css";

export const ToggleThemeButton = () => {
  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  return (
    <button
      className={styles.toggleButton}
      style={{
        backgroundColor: isDarkMode ? "#eeeeee" : "#333333",
        color: isDarkMode ? "#000000" : "#ffffff",
        padding: "10px 20px",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer",
        fontSize: "16px",
      }}
      onClick={() => setIsDarkMode(!isDarkMode)}
    >
      {" "}
      {isDarkMode ? "☀️ Go Light" : "🌙 Go Dark"}
    </button>
  );
};
