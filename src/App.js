import "./App.css";
import Tod from "./Tod.js";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./Contexts/TodosContext.js";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    primary: {
      main: "#FF0000",
    },
  },
});
const intialTodos = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "ايذسهخابثصخ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "ايذسهخابثصخ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "ايذسهخابثصخ",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(intialTodos);
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          alignItems: "center",
          height: "100vh",
          background: "black",
          fontFamily: "Alexandria !important",
        }}
      >
        <TodosContext.Provider value={{ todos: todos, setTodos: setTodos }}>
          <Tod />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
