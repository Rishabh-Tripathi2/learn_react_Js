import {
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  TextField,
} from "@mui/material";
import { ArrowBigRight, ListCheck, SendHorizonal } from "lucide-react";
import { useMemo, useRef, useState } from "react";

function SeachMemo() {
  const users = [
    { id: 1, name: "Rahul", age: 22 },
    { id: 2, name: "Aman", age: 24 },
    { id: 3, name: "Priya", age: 21 },
    { id: 4, name: "Rohit", age: 25 },
    { id: 5, name: "Neha", age: 23 },
    { id: 6, name: "Raj", age: 26 },
  ];
  const [search, setSearch] = useState("");
  const ref=useRef(null);
  const filterUser = useMemo(() => {
    return users.filter((item) =>(item.name.toLowerCase().includes(search.toLowerCase())))
  },[users,search]);
  
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box
        sx={{
          minWidth: "300px",
          maxWidth: "500px",
        }}
      >
        <TextField
          fullWidth
          inputRef={ref}
          label="Search name"
          slotProps={{
            input: {
              endAdornment: (
                <IconButton onClick={()=>{
                    setSearch(ref.current.value);
                    ref.current.value='';
                }}>
                  <SendHorizonal />
                </IconButton>
              ),
            },
          }}
        />
        <List
          sx={{
            border: "1px solid wheat",
            marginTop: "10px",
            height: "300px",

            overflow: "auto",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
          subheader={
            <ListSubheader>
              Student name and age
              <Divider />
            </ListSubheader>
          }
        >
          {filterUser.map((item, idx) => {
                console.log('filer');
                
                return (
                  <ListItem key={idx} disablePadding>
                    <ListItemButton>
                      <ListItemIcon>
                        <ArrowBigRight />
                      </ListItemIcon>
                      <ListItemText primary={item.name} secondary={item.age} />
                    </ListItemButton>
                  </ListItem>
                );
              })}
        </List>
      </Box>
    </Box>
  );
}

export default SeachMemo;
