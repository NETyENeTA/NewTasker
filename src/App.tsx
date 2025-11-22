import { ThemeProvider } from "@emotion/react";
import { GlobalStyles } from "./styles/global";
import { theme } from "./styles/theme";
// import { Header } from "./staff/Header";
// import { Text } from "./staff/Text";
// import { Input } from "./entities/Input";
// import { Button } from "./entities/Button";
import {TaskManager} from './TaskManager'


function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />

      
      <TaskManager></TaskManager>

    </ThemeProvider>
  );
}

export default App;
