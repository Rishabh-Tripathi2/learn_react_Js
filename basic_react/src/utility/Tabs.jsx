import { Box, Tab, Tabs, Typography } from '@mui/material'
import  { useState } from 'react'
import SeachMemo from '../MiniProject/SeachMemo';
import { AlignHorizontalDistributeCenter } from 'lucide-react';

function Tabs_Learn() {
    const [value,setValue]=useState(0)
    const handleChange=(event,newValue)=>{
            console.log(event,newValue);
            setValue(newValue);
    }
    
  return (
   <Box sx={{display:'flex',
    

   }} >
        <Tabs textColor='secondary' indicatorColor='secondary' sx={{
            width:'300px'
        }} variant='fullWidth' scrollButtons="auto" orientation='vertical' value={value} onChange={handleChange} >
             <Tab label="Home" />   
             <Tab iconPosition='start' icon={<AlignHorizontalDistributeCenter/>} label="About" />
             <Tab label="Other" />
             <Tab label="Contant"  />   
             <Tab label="Feature" />
             <Tab label="Help" />
        </Tabs>
        <CustomPanel  value={value} index={0}>
            <Typography>Home page</Typography>
            <SeachMemo/>
        </CustomPanel>
        <CustomPanel value={value} index={1} >
            <Typography>About PAge</Typography>
        </CustomPanel>
        <CustomPanel value={value} index={2} >
            <Typography>Other page</Typography>
        </CustomPanel>
         <CustomPanel value={value} index={3} >
            <Typography>Contant page</Typography>
        </CustomPanel>
         <CustomPanel value={value} index={4} >
            <Typography>Feature page</Typography>
        </CustomPanel>
         <CustomPanel value={value} index={5} >
            <Typography>Help page</Typography>
        </CustomPanel>
   </Box>
  )
}

function CustomPanel({value,index,children}){
    return (<div hidden={value!==index}>
                {
                    index===value && <Box>
                        {children}
                    </Box>
                }
    </div>)
}
export default Tabs_Learn
