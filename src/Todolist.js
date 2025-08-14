/** @format */
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Grid } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./Todo";
import TextField from "@mui/material/TextField";
import { TodosContext } from "./conetext/TodosContext"; // تأ
import { useContext, useState, useEffect, useMemo } from "react";
import { parse, v4 as uuidv4 } from "uuid";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

export default function Todolist() {
  
   const [ShowUpdateDialog, setShowUpdateDialog] = useState('');
  const[dialogtodo,setdialogtodo]=useState(false)
  const [ShowDeletDialog, setShowDeletDialog] = useState(false);
  const { todos, settodos } = useContext(TodosContext);
  const [titleinput, settitleinput] = useState("");
  const [displaytodotype, setdisplaytodotype] = useState("all");
  function Handelcheckclick(todoid) {}

  const completedTodos = useMemo(() => {
    return todos.filter((todo) => {
      return todo.iscompleted;
    });
  }, [todos]);

  const notcompletedTodos = useMemo(() => {
    return todos.filter((todo) => {
      return !todo.iscompleted;
    });
  }, [todos]);

  let todostoberendered = todos;
  if (displaytodotype === "completed") {
    todostoberendered = completedTodos;
  } else if (displaytodotype === "non-completed") {
    todostoberendered = notcompletedTodos;
  } else {
    todostoberendered = todos;
  }

  useEffect(() => {
    const storedTodos = localStorage.getItem("todos");
    // تحقق أولاً من أن القيمة ليست فارغة قبل تحويلها
    if (storedTodos) {
      settodos(JSON.parse(storedTodos));
    }
    // إذا كانت فارغة، لا تفعل شيئًا، ودع الحالة الأولية من App.js كما هي
  }, []);
  function changedispletype(event) {
    setdisplaytodotype(event.target.value);
  }
  function handeladdclick() {
    const newtodo = {
      id: uuidv4(),
      Title: titleinput,
      details: "",
      iscompleted: false,
    };

    const updetedtodos = [...todos, newtodo];
    settodos([...todos, newtodo]);
    localStorage.setItem("todos", JSON.stringify(updetedtodos));
    // JSON.parse(localStorage.getItem([...todos, newtodo]))
    settitleinput("");
  }

  function openDeletDialog(todo) {
    setdialogtodo(todo)
   
setShowDeletDialog(true);
  }
  function openupdetdilog(todo){
setdialogtodo(todo)
setShowDeletDialog(true)
  }
  function HandelDeletDialogClose() {
    setShowDeletDialog(false);
  }

  function HandelDeleteConefrmation() {
 
    const updetedtodos = todos.filter((event) => {
      return event.id !== dialogtodo.id;
    });
    settodos(updetedtodos);
    localStorage.setItem("todos", JSON.stringify(updetedtodos));
    setShowDeletDialog(false)
  }
  function HandelUpdateClose() {
    setShowUpdateDialog(false);
  }
 

  function HandelUpdetConefrmation() {
    const updetedtodos = todos.map((event) => {
      if (event.id == dialogtodo.id) {
        event.Title = dialogtodo.Title;
        event.details = dialogtodo.details;
      }

      return event;
    });

    settodos(updetedtodos);
    localStorage.setItem("todos", JSON.stringify(updetedtodos));

    HandelUpdateClose();
  }
  const Todojsx = todostoberendered.map((event) => {
    return (
      <Todo
        key={event.id}
        todo={event}
        handelcheck={Handelcheckclick}
        showdelet={openDeletDialog}
        showupdet={openupdetdilog}
      />
    );
  });
  return (
    <>
      <Dialog
        onClose={HandelDeletDialogClose}
        open={ShowDeletDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure you want to delete the task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            You cannot undo the deletion once it is completed.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={HandelDeletDialogClose}>closing!</Button>
          <Button autoFocus onClick={HandelDeleteConefrmation}>
            Yes, delete
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        onClose={HandelUpdateClose}
        open={ShowUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Modify the task"}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="Task title"
            type="email"
            fullWidth
            variant="standard"
            value={dialogtodo.Title}
            onChange={(event) =>
             settitleinput({ ...dialogtodo, Title: event.target.value })
            }
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label="the details"
            type="email"
            fullWidth
            variant="standard"
            value={dialogtodo.details}
            onChange={(event) =>
             settitleinput ({ ...dialogtodo, details: event.target.value })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={HandelUpdateClose}>closing!</Button>
          <Button autoFocus onClick={HandelUpdetConefrmation}>
            to update
          </Button>
        </DialogActions>
      </Dialog>
      <Container maxWidth="sm">
        <Card
          sx={{ minWidth: 275 }}
          style={{ maxHeight: "80vh", overflow: "auto" }}
        >
          <CardContent>
            <Typography
              gutterBottom
              sx={{ color: "text.secondary", fontSize: 14 }}
            ></Typography>
            <Typography variant="h4" component="div">
              Todolist
            </Typography>
            <ToggleButtonGroup
              style={{ marginTop: "20px" }}
              value={displaytodotype}
              exclusive
              onChange={changedispletype}
              aria-label="text alignment"
            >
              <ToggleButton value="all">total</ToggleButton>
              <ToggleButton value="non-completed">Achieved</ToggleButton>
              <ToggleButton value="completed">Unfulfilled</ToggleButton>
            </ToggleButtonGroup>
            {Todojsx}
            <Grid container style={{ marginTop: "20px" }} spacing={2}>
              <Grid
                size={8}
                display="flex"
                alignItems="center"
                justifyContent="space-around"
              >
                <TextField
                  id="outlined-basic"
                  label="Task title"
                  style={{ width: "100%" }}
                  variant="outlined"
                  value={titleinput}
                  onChange={(event) => {
                    settitleinput(event.target.value);
                  }}
                />
              </Grid>
              <Grid
                size={4}
                display="flex"
                alignItems="center"
                justifyContent="space-around"
              >
                <Button
                  onClick={() => {
                    handeladdclick();
                  }}
                  style={{ width: "100%", height: "100%" }}
                  variant="contained"
                  disabled={titleinput.length === 0}
                >
                  addition
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  );
}
