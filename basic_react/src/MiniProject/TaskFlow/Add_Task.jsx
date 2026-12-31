import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  MenuItem,
  Radio,
  TextField,
  Typography,
} from "@mui/material";
import {  useState } from "react";

export default function Add_Task({setValue,dispatch,editItem,setEditItem}) {
  const [formData, setFormData] = useState(editItem ?? {
    title: "",
    subtitle: "",
    priority: "",
    isComplete: false,
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRadioToggle = () => {
    setFormData((prev) => ({
      ...prev,
      isComplete: !prev.isComplete,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Task Data:", formData);
    if(!editItem)
    dispatch({
      type:'add_todos',
      payload:{...formData}
    })
    else dispatch({type:'Edit_Todo',payload:{...formData}})
    setEditItem(null);
    setValue(1);
  };

  return (
    <Box sx={{ height: "100vh", padding: "10px", boxSizing: "border-box" }}>
      <Typography sx={{ fontFamily: "monospace" }}>New Task</Typography>
      <Divider sx={{ backgroundColor: "gray", m: "5px 0" }} />

      {/* form controll */}
      <FormControl
        component="form"
        onSubmit={handleSubmit}
        fullWidth
      >
        <Box sx={{
          display:'flex',
          flexDirection:{xs:'column',sm:'column',md:'row'},
          gap:'20px',
          mt:'10px'
        }} >
          {/* TextField */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              width:{xs:'90%',sm:'90%',md:'56%'}
            }}
          >
            <TextField
              required
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              label="Title"
              sx={{
                "& .MuiInputBase-input": {
                  color: "#F8FAFC",
                  fontFamily: "monospace",
                  
                },
                "& .MuiInputLabel-root": {
                  color: "#94A3B8",
                  fontFamily: "monospace",
                  
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F8FAFC",
                  outlineColor: "white",
                  fontFamily: "monospace",
                  fontSize: { xs: "10px",md:'20px',lg:'30px' },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "lightgray",
                  opacity: 1,
                  fontFamily: "monospace",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#9e9e9e",
                },
              }}
            />

            <TextField
              required
              name="subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              multiline
              placeholder="Add a detailed description"
              label="Description"
              rows={5}
              sx={{
                
                "& .MuiInputBase-input": {
                  color: "#F8FAFC",
                  fontFamily: "monospace",
                },
                "& .MuiInputLabel-root": {
                  color: "#94A3B8",
                  fontFamily: "monospace",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F8FAFC",
                  outlineColor: "white",
                  fontFamily: "monospace",
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "lightgray",
                  opacity: 1,
                  fontFamily: "monospace",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#9e9e9e",
                },
              }}
            />
          </Box>
          <Divider flexItem  orientation="vertical" sx={{
            background:'#94A3B8',
            display:{sm:'none',md:'block'}
          }} />
          {/* select & radio */}
          <Box sx={{
              display:'flex' ,
              alignItems:{sm:'center',md:'flex-start'},
              flexDirection:{xs:'row',sm:'row',md:'column'},
              justifyContent:{xs:'space-between',sm:'space-between',md:'flex-start'},
              width:{xs:'90%',sm:'90%',md:'44%'},
              mt:{xs:'20px',md:'0%'},
              gap:'20px'


          }} >
            <TextField
              
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              select
              label="Priorty"
              sx={{
                width: {xs:"40%",md:'70%'},
                "& .MuiSelect-icon": {
                  color: "#94A3B8",
                  fontSize: "28px",
                  right: "12px",
                },
                "& .MuiInputBase-input": {
                  color: "#F8FAFC",
                  fontFamily: "monospace",
                },
                "& .MuiInputLabel-root": {
                  color: "#94A3B8",
                  fontFamily: "monospace",
                },
                "& .MuiInputLabel-root.Mui-focused": {
                  color: "#F8FAFC",
                  outlineColor: "white",
                  fontFamily: "monospace",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#9e9e9e",
                },
              }}
              slotProps={{
                select:{
                  MenuProps:{
                    slotProps:{
                      paper:{
                      sx:{
                        backgroundColor:'#0B1120',
                        color:'#94A3B8'
                      }
                    }
                    }
                  }
                }
              }}
            >
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </TextField>

            <FormControlLabel
              label="Complete"
              control={
                <Radio
                  checked={formData.isComplete}
                  onClick={handleRadioToggle}
                  sx={{
                    color: "blue",
                    "&.Mui-checked": {
                      color: "blue",
                    },
                  }}
                />
              }
              sx={{
                "& .MuiFormControlLabel-label": {
                  color: "#94A3B8",
                  fontFamily: "monospace",
                },
              }}
            />
          </Box>
        </Box>
        {/* Button controll */}
        <Box sx={{
          display:'flex',
          justifyContent:'space-between',
          width:{xs:'90%',sm:'90%',md:'40%'},
          alignItems:'center',
          mt:{xs:'100px',md:'50px'}
        }}>
          <Button sx={{
              color:'white',
              '&.MuiButton-root':{
                  backgroundColor:'#475569',
                  color:'#94A3B8'
              }
          }} onClick={()=>{
            setEditItem(null);
            setValue(1)
          }} type="button">Close</Button>
          <Button sx={{
              '&.MuiButton-root':{
                  backgroundColor:'#3B82F6',
                  color:'white'
              }
          }} type="submit">Save</Button>
        </Box>
      </FormControl>
    </Box>
  );
}
