/** @format */
// import logo from "./logo.svg";
import "./App.css";
import Todolist from "./Todolist";
import { TodosContext } from "./conetext/TodosContext"; // ت

import { useState } from "react";                            

import { v4 as uuidv4 } from "uuid";

const ineshtodos = [
  {
    id: uuidv4(),
    Title: "Reading a book",
    details: "Early risers",
    iscompleted: false,
  },
  {
    id: uuidv4(),
    Title: "Reading a book",
    details: "Early risers",
    iscompleted: false,
  },
  {
    id: uuidv4(),
    Title: "Reading a book",
    details: "Early risers",
    iscompleted: false,
  },
];

function App() {
  const [todos, settodos] = useState(ineshtodos);

  return (
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#90a4ae",
      }}
    >
       <TodosContext.Provider value={{ todos, settodos }}>
        <Todolist />
       </TodosContext.Provider>
    </div>
  );
}
export default App;
