import { createContext, useState } from "react";

export const ThemeContext = createContext();
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  return (
    <ThemeContext.Provider value={{ isDarkMode, setIsDarkMode }}>
      <div
        style={{
          backgroundColor: isDarkMode ? "#1a1a1a" : "#f5f5f5",
          color: isDarkMode ? "#f5f5f5" : "#222222",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
