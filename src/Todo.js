/** @format */

import { Grid } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import IconButton from "@mui/material/IconButton";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import { TodosContext } from "./conetext/TodosContext";
import { useContext, useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";



export default function Todo({ todo, showdelet,showupdet }) {
 const [ShowDeletDialog, setShowDeletDialog] = useState(false);
 
  const [updateTodo, setUpdateTodo] = useState({
    Title: todo.Title,
    details: todo.details,
  });
  const { todos, settodos } = useContext(TodosContext);
  function Handelcheckclick() {
    const updetedtodos = todos.map((event) => {
      if (event.id == todo.id) {
        event.iscompleted = !event.iscompleted;
      }

      return event;
    });
    localStorage.setItem("todos", JSON.stringify(updetedtodos));
    settodos(updetedtodos);
  }
  function HandelDeleteclick() {
    showdelet(todo)
  }
  function HandelUpdateclick() {
   showupdet(todo)
  }
  
  
  function HandelDeletDialogClose() {
    setShowDeletDialog(false);
  }
  

  return (
    <>
     
      
      <Card sx={{ minWidth: 275, marginTop: 5 }}>
        <CardContent>
          <Grid container spacing={2}>
            <Grid size={8}>
              <Typography variant="h4" sx={{ textAlign: "left" }}>
                {todo.Title}
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  textAlign: "left",
                  textDecoration: todo.iscompleted ? "line-through" : "none",
                }}
              >
                {todo.details}
              </Typography>
            </Grid>
            <Grid
              size={4}
              display="flex"
              alignItems="center"
              justifyContent="space-around"
            >
              <IconButton
                onClick={Handelcheckclick}
                className="iconbutton"
                aria-label="delete"
                style={{
                  background: todo.iscompleted ? "#ab47bc" : "#7986cb",
                  color: "#e8eaf6",
                  border: "solid #e8eaf6 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                className="iconbutton"
                aria-label="delete"
                style={{
                  background: "#5c6bc0",
                  color: "#8e24aa",
                  border: "solid #e8eaf6 3px",
                }}
                onClick={HandelUpdateclick}
              >
                <AddReactionIcon />
              </IconButton>
              <IconButton
                className="iconbutton"
                aria-label="delete"
                style={{
                  background: "#5c6bc0",
                  color: "#f44336",
                  border: "solid #e8eaf6 3px",
                }}
                onClick={HandelDeleteclick}
              >
                <DeleteOutlinedIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
