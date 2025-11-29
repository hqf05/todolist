import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";

// components
import Todo from "./Todo";
import Grid from "@mui/material/Grid";
import { useContext, useState, useEffect } from "react";
import { TodosContext } from "./Contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";

export default function Tod() {
  const {todos, setTodos} = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
  const [displayedTodosType, setDisplayedTodosType] = useState("all");
  // filteration arrays
  const completedTodos = Array.isArray(todos)
    ? todos.filter((t) => t.isCompleted)
    : [];
  const notcompletedTodos = Array.isArray(todos)
    ? todos.filter((t) => !t.isCompleted)
    : [];

  let todosToBeRender = todos;

  if (displayedTodosType == "completed") {
    todosToBeRender = completedTodos;
  } else if (displayedTodosType == "non-completed") {
    todosToBeRender = notcompletedTodos;
  } else {
    todosToBeRender = todos;
  }
  const todosJsx = todosToBeRender.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("todos"));
      const storageTodos = Array.isArray(data) ? data : [];
      setTodos(storageTodos);
    } catch (e) {
      console.error("Failed to parse todos:", e);
    }
  }, []);
  function changeDisplayedType(e) {
    setDisplayedTodosType(e.target.value);
  }
  function handleAddClic() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(todos));
    setTitleInput("");
  }

  return (
    <div>
      <Container maxWidth="lg">
        <Card
          sx={{ minWidth: 700 }}
          style={{ maxHeight: "80vh", overflow: "scroll" }}
        >
          <CardContent>
            <Typography variant="h2">
              مهامي
              <hr></hr>
            </Typography>

            <ToggleButtonGroup
              value={displayedTodosType}
              onChange={changeDisplayedType}
            >
              <nav>
                <ToggleButton value="non-completed" color="error">
                  غير المنجزة
                </ToggleButton>
                <ToggleButton value="completed" color="success">
                  المنجزة
                </ToggleButton>
                <ToggleButton value="all">الكل</ToggleButton>
              </nav>
            </ToggleButtonGroup>
            {/* All Todos */}
            {todosJsx}
            {/* ===All Todos=== */}

            {/*  INPUT + ADD BUTTON */}
            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid
                size={{ xs: 4 }}
                display="flex"
                justifyContent="space-around"
                alignItems="center "
              >
                <Button
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  onClick={() => {
                    handleAddClic();
                  }}
                  disabled={titleInput.length == 0}
                >
                  اضافة
                </Button>
              </Grid>
              <Grid
                size={{ xs: 8 }}
                display="flex"
                justifyContent="space-around"
                alignItems="center "
              >
                <TextField
                  style={{ width: "100%" }}
                  id="outlined-basic"
                  label="عنوان المهمة"
                  variant="outlined"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
              </Grid>
            </Grid>
            {/*  === INPUT + ADD BUTTON ==== */}
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
