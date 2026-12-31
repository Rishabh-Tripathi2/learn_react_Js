import {
  Box,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
// import { useState } from "react";
import { CircleDashedCheck, Edit, Search, Trash } from "lucide-react";
import { useMemo,  useState } from "react";

export default function Dash_Board({dispatch,todos,setEditItem,setValue}) {
  const [search,setSearch]=useState('');
  const data=useMemo(()=>{
      return todos.filter(item=>item.title.toLowerCase().includes(search.toLowerCase()))
  },[search,todos])
  const completed=data.reduce((acc,item)=>{
    return acc+item.isComplete;
  },0);
  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        padding: "10px",
        boxSizing: "border-box",
      }}
    >
      <TextField
        onChange={(e)=>setSearch(e.target.value)}
        sx={{
          width: "90%",
          "& .MuiInputBase-input": {
            color: "#F8FAFC",
          },
          "& .MuiInputLabel-root": {
            color: "#94A3B8",
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: "#F8FAFC",
            outlineColor: "white",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "lightgray",
            opacity: 1,
          },
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#9e9e9e",
          },
        }}
        
        label="Search Task, categories"
        slotProps={{
          input: {
            endAdornment: (
              <IconButton sx={{ color: "#F8FAFC" }} >
                <Search />
              </IconButton>
            ),
          },
        }}
      />
      <Box>
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: { xs: "15px", sm: "18px", md: "20px", lg: "30px" },
            fontWeight: "700",
            color: "#F8FAFC",
          }}
        >
          Manage Your day like a pro.
        </Typography>
        <Typography
          sx={{
            fontFamily: "monospace",
            fontSize: { xs: "7px", sm: "12px", md: "14px", lg: "18px" },
            color: "#94A3B8",
          }}
        >
          Track work and personal tasks, darg to reorder,and keep your progress
          moving
        </Typography>

        <Box
          sx={{
            display: "grid",
            width: "98%",
            gridTemplateColumns: {
              xs: "repeat(2,1fr)",
              sm: "repeat(3,1fr)",
              md: "repeat(4,1fr)",
            },
            gridAutoRows: { xs: "70px", sm: "72px", md: "90x", lg: "110px" },
            mt: "10px",
            boxSizing: "border-box",
            gap: "10px",
          }}
        >
          <Paper sx={{ padding: "10px", background: "#162032" ,border:'1px solid #334155',borderRadius:'16px'}}>
            <Typography
              sx={{
                fontFamily: "monospace",
                color: "#F8FAFC",
                fontSize: { xs: "10px", sm: "14px", md: "16px", lg: "18px" },
              }}
            >
              {" "}
              Total Tasks{" "}
            </Typography>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: { xs: "12px", sm: "16px", md: "18px", lg: "30px" },
                color: "#94A3B8",
              }}
            >
              {data.length}
            </Typography>
          </Paper>
          <Paper sx={{ padding: "10px", background: "#162032" ,border:'1px solid #334155',borderRadius:'16px'}}>
            <Typography
              sx={{
                fontFamily: "monospace",
                color: "#F8FAFC",
                fontSize: { xs: "10px", sm: "14px", md: "16px", lg: "18px" },
              }}
            >
              {" "}
              Completed{" "}
            </Typography>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: { xs: "12px", sm: "16px", md: "18px", lg: "30px" },
                color: "#94A3B8",
              }}
            >
              {completed}
            </Typography>
          </Paper>
          <Paper sx={{ padding: "10px", background: "#162032",border:'1px solid #334155',borderRadius:'16px' }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                color: "#F8FAFC",
                fontSize: { xs: "10px", sm: "14px", md: "16px", lg: "18px" },
              }}
            >
              {" "}
              Pending{" "}
            </Typography>
            <Typography
              sx={{
                fontFamily: "monospace",
                fontSize: { xs: "12px", sm: "16px", md: "18px", lg: "30px" },
                color: "#94A3B8",
              }}
            >
              {data.length-completed}
            </Typography>
          </Paper>
          <Paper sx={{ padding: "10px", background: "#162032",border:'1px solid #334155',borderRadius:'16px' }}>
            <Typography
              sx={{
                fontFamily: "monospace",
                color: "#F8FAFC",
                fontSize: { xs: "10px", sm: "14px", md: "16px", lg: "18px" },
              }}
            >
              {" "}
              Progress{" "}
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "12px", sm: "16px", md: "18px", lg: "30px" },
                color: "#94A3B8",
                fontFamily: "monospace",
              }}
            >
              {data.length ?Math.floor((completed/data.length)*100):0}%
            </Typography>
            <LinearProgress variant="determinate" value={(completed/todos.length)*100} />
          </Paper>
        </Box>
      </Box>
      <Box>
        <Box sx={{display:'flex',gap:'20px',m:'5px'}} >
          <IconButton variant="outlined" sx={{
            fontSize:'15px',
            color:'#94A3B8',
            fontFamily:'monospace'
          }} >All</IconButton>
          <IconButton variant="outlined"  sx={{
            fontSize:'15px',
            color:'#94A3B8',
            fontFamily:'monospace'
          }}  >Pending</IconButton>
          <IconButton variant="outlined"  sx={{
            fontSize:'15px',
            color:'#94A3B8',
            fontFamily:'monospace'
          }}  >Completed</IconButton>
        </Box>
        <Paper
          sx={{
            overflowX: "auto",
            height: { xs: "225px", sm: "185px", md: "280px", lg: "232px" },
            backgroundColor: "#0F172A",
            "&:: -webkit-scrollbar": {
              display: "none",
            },
            border: "1px solid #1E293B",
            borderRadius:'16px'
          }}
        >
          <List
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: 'flex-start',
              gap: "10px",
            }}
          >
           {data.map((item,idx)=>{
             return <ListItem
              key={idx}
              sx={{
                width: { xs: "96%", sm: "96%", md: "90%", lg: "90%" },
                border: "1px solid  #334155",
                borderRadius: "15px",
                backgroundColor: "#162032",
                '&:hover':{
                  backgroundColor:'#1E293B',
                  borderColor:'#3B82F6'
                },
                marginLeft:'10px'
              }}
              disablePadding
            >
              <IconButton
                sx={{ display: "flex", justifyContent: "center" ,mr:'5px',color:item.isComplete?'red' :'#94A3B8'}}
                onClick={()=>dispatch({type:'Edit_Todo',payload:{id:item.id,isComplete:!item.isComplete}})}
              >
                <CircleDashedCheck />
              </IconButton>
              <ListItemText
                slotProps={{
                  primary: {
                    sx: {
                      color: "#F8FAFC",
                    },
                  },
                  secondary: {
                    sx: {
                      color: "#94A3B8",
                    },
                  },
                }}
                primary={item.title}
                secondary={item.subtitle}
              />
              <Box>
                <IconButton onClick={()=>{
                    setEditItem(item);
                    setValue(0);
                    
                }} >
                  <Edit color="#3B82F6" />
                </IconButton>
                <IconButton onClick={()=>dispatch({type:'delete',payload:{id:item.id}})} >
                  {" "}
                  <Trash color="#F87171" />{" "}
                </IconButton>
              </Box>
            </ListItem>
           })}

          </List>
        </Paper>
      </Box>
    </Box>
  );
}
