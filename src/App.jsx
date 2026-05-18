import { ThemeProvider } from "./assets/component/ThemeProvider";
import { ToggleThemeButton } from "./assets/component/ToggleThemeButton";
import ThemeMessage from "./assets/component/ThemeMessage";

const App = () => {
  return (
    <>
      <ThemeProvider>
        <ThemeMessage />
        <ToggleThemeButton />
      </ThemeProvider>
    </>
  );
};
export default App;
