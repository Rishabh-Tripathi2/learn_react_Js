import { Box, Tab, Tabs, Typography } from "@mui/material";
import { useEffect, useReducer, useState } from "react";
import Dash_Board from "./Dash_Board";
import Add_Task from "./Add_Task";
import Task_List from "./Task_List";
import Completed_List from "./Completed_List";
const initialState = {
  todos: [{
  id: 9,
  title: "Build a Full Stack E-Commerce App",
  subtitle: "Develop a responsive e-commerce platform using React, Node.js, Express and MongoDB with authentication, product management and payment integration.",
  isComplete: false,
  priority: "high",
}],
  filter: "ALL",
};
function UseReducerHook() {
  const [state, dispatch] = useReducer((state, action) => {
    switch (action.type) {
      case "add_todos":
        return {
          ...state,
          todos: [
            ...state.todos,
            {
              id: Date.now(),
              title: action.payload.title,
              subtitle: action.payload.subtitle,
              isComplete: action.payload.isComplete,
              priority: "medium",
            },
          ],
        };
      case "poplast":
        return {
          ...state,
          todos: state.todos.slice(0, -1),
        };
      case "delete":
        return {
          ...state,
          todos: state.todos.filter((item) => item.id !== action.payload.id),
        };
      case "Edit_Todo":
        return {
          ...state,
          todos: state.todos.map((item) =>
            item.id === action.payload.id
              ? {
                  ...item,
                  title: action.payload.title?.trim()
                    ? action.payload.title
                    : item.title,
                  subtitle: action.payload.subtitle?.trim()
                    ? action.payload.subtitle
                    : item.subtitle,
                  isComplete: action.payload.isComplete ?? item.isComplete,
                  priority: action.payload.priority || item.priority,
                }
              : item,
          ),
        };
      case "Clear_All":
        return {
          ...state,
          todos: [],
        };
      case "Filter_All":
        return {
          ...state,
          filter: action.payload.filter ?? state.filter,
        };
      
      default:
        return state;
    }
  }, JSON.parse(localStorage.getItem('state'))??initialState);

  const [value, setValue] = useState(1);
  const [editItem,setEditItem]=useState(null);
  useEffect(()=>{
    localStorage.setItem("state",JSON.stringify(state));
  },[state])
  return (
    <Box
      sx={{
        display: "flex",
        position: "relative",
        backgroundColor: "#0B1120",
        color: "white",
        margin: "0%",
        height: "98vh",
        width: "98vw",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          color: "#3979B9",
          top: "10px",
          position: "absolute",
          textAlign: "center",
          width: "200px",
        }}
      >
        TaskFlow Pro
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "#B0B8C5",
          width: "200px",
          position: "absolute",
          top: "40px",
          textAlign: "center",
        }}
      >
        Smart Productivity Hub
      </Typography>
      <Tabs
        sx={{
          width: { xs: "180px", sm: "190px", md: "200px", lg: "200px" },
          mt: "80px",
          "& .MuiTab-root": {
            color: "gray",
            fontFamily: "monospace",
          },
          "& .MuiTab-root.Mui-disabled": {
            color: "#94A3B8",
          },
        }}
        value={value}
        orientation="vertical"
        onChange={(e, newValue) => setValue(newValue)}
      >
        <Tab label="new Task" />
        <Tab label="DashBoard" />
        <Tab label="Tasks" disabled />
        <Tab label="Categories" disabled />
        <Tab label="Completed" disabled />
      </Tabs>
      <Box
        sx={{
          minWidth: 0,
          height: "100%",
          flex: 1,
        }}
      >
        <CustomPanel value={value} index={1}>
          <Dash_Board setValue={setValue} setEditItem={setEditItem} dispatch={dispatch} todos={state.todos} />
        </CustomPanel>
        <CustomPanel value={value} index={0}>
          <Add_Task setEditItem={setEditItem}  editItem={editItem} setValue={setValue} dispatch={dispatch} />
        </CustomPanel>
        <CustomPanel value={value} index={2}>
          <Task_List />
        </CustomPanel>
        <CustomPanel value={value} index={4}>
          <Completed_List />
        </CustomPanel>
        <CustomPanel value={value} index={3}>
          <Typography>Categories task</Typography>
        </CustomPanel>
      </Box>
    </Box>
  );
}

export default UseReducerHook;

function CustomPanel({ index, value, children }) {
  return (
    <div hidden={index !== value}>
      {index === value && <Box>{children}</Box>}
    </div>
  );
}
