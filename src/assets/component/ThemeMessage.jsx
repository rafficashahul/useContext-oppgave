import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";
const ThemeMessage = () => {
  const { isDarkMode } = useContext(ThemeContext);
  return (
    <div>
      <h1 style={{ fontSize: "2rem", fontWeight: "600", marginBottom: "3rem" }}>
        {isDarkMode
          ? "🌙 Easy on the eyes! You are in Dark Mode!"
          : "☀️ Bright and shiny! You are in Light Mode!"}
      </h1>
    </div>
  );
};

export default ThemeMessage;
