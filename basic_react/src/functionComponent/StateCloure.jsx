import { Box, Button, Typography } from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react"


function StateCloure() {
    const [count,setCount]=useState(0);

    // const user=useMemo(()=>({
    //     name:'Rahul',
    //     age:22
    // }),[]);
    
    // const getData=useCallback(()=>{
    //     console.log("fetching  data");
        
    // },[]);
    console.log('render');
    
    // useEffect(()=>{
    //    const timer=setInterval(()=>{
    //         setCount(count=>count+1);
    //    },1000);

    //    return ()=>clearInterval(timer);
    // },[]);

    function handleScroll() {
  console.log("Scrolling...");
}

window.addEventListener("scroll", handleScroll);

  return (
    <Box>
        <Typography>
            {count}
        </Typography>
        <Button onClick={()=>setCount(count+1)} >
            Increse
        </Button>
    </Box>
    
  )
}

export default StateCloure
