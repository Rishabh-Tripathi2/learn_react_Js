import { Box, Button, Typography } from "@mui/material"
import { memo, useCallback, useState } from "react"

// function CallBack() {
//     const [count,setC]=useState(0);
//     const handle=useCallback(()=>{
//         console.log("Button  clicked");
        
//     },[])
//   return (
//     <Box>
//         <Typography>
//             {count}
//         </Typography>
//         <Button onClick={()=>setC(count+1)} >
//             InClice
//         </Button>
//         <Child  handle={handle} />
//     </Box>
//   )
// }
// const Child=memo(function Child({handle}){
//     console.log('Chuld render');
    
//     return (
//         <Box>
//             <Button onClick={handle}>
//                 Click
//             </Button>
//         </Box>
//     )
// })

function CallBack(){
    const [c,sc]=useState(0);
    const han=useCallback(()=>{
        console.log('first',c);
        
        sc(c+1);
    },[c])
    return (
        <Box>
            {c}
            <Button onClick={han} >Click</Button>
        </Box>
    )
}
export default CallBack
