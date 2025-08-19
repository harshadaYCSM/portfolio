import React, { useState } from "react";
import { CustomThemeProvider } from "./context/ThemeContext";
import Home from "./views/Home";
import LoadingScreen from "./components/LoadingScreen";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <CustomThemeProvider>
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <Home />
      )}
    </CustomThemeProvider>
  );
}

export default App;










