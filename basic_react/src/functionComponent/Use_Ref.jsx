import { createRef, useEffect, useRef, useState } from "react"
import { Box, Button, Divider, TextField, Typography } from '@mui/material'

// function Use_Ref1() {
//     const count=useRef(0);
//     const inRef=useRef(null);
//     function increase(){
//         count.current++;
//         console.log(count);
//     }
//     function focusF(){
//         console.log(inRef.current.value);
//         inRef.current.value="";
//         inRef.current.blur();
//     }
//   return (
//     <>
//       <Typography>
//         {count.current}
//       </Typography>
//       <Button onClick={increase} >
//         Click me
//       </Button>
//       <Divider sx={{margin:'10px'}}/> 
//       <TextField inputRef={inRef} />
//       <Button onClick={focusF} >
//         Focus me
//     </Button>
//     </>
//   )
// }

// function Use_Ref(){
//     const [count,setCount]=useState(0);
//     const prev=useRef();
//     const p=createRef();
//     console.log("Prev",prev);
//     console.log("P-",p);
    
    
//     // useEffect(()=>{
//     //     prev.current=count;
//     // },[count])
//     return (
//         <>
//             <Typography>prev : {prev.current}</Typography>
//             <Typography> curr { count}</Typography>
//             <Button onClick={()=>{
//                 prev.current=count;
//                 setCount(count+1);        
//             }}>
//                     Click me
//             </Button>
//         </>
//     )
// }

// function Use_Ref(){
//     const timer=useRef();
//     function start(){
//         console.log('call');
//         clearTimeout(timer.current);
//         timer.current=setTimeout(()=>{
//             console.log("Hellow ji");
            
//         },3000);
//     }
//     function end(){
//         clearTimeout(timer.current);
//     }
//     useEffect(()=>{
//         console.log('didmount');
        
//         return ()=>{
//             clearTimeout(timer.current);
//         }
//     },[])
//     console.log('render');
//     const [count, setCount] = useState(0);
//   const timerRef = useRef(null);

//   function startTimer() {
//     // if (timerRef.current !== null) return;

//     timerRef.current = setInterval(() => {
//       setCount(prev => prev + 1);
//     }, 1000);
//   }

//   function stopTimer() {
//     clearInterval(timerRef.current);
//     timerRef.current = null;
//   }
    
//     return (
//     <>
//         <Typography>{count}</Typography>
//         <Button onClick={startTimer}>st-Inverval</Button>
//         <Button onClick={stopTimer} >en-Interval</Button>
//         <Button onClick={start} >Start</Button>
//         <Button onClick={end}>End</Button>
//     </>
//     )
// }
 
function Use_Ref(){
    const [count,setState]=useState(0);
    const timer=useRef(null);
    function start(){
        if(timer.current!==null) return;
        timer.current=setInterval(()=>{
            console.log(count);
            
            setState(p=>p+1);
        },1000)
    }
    function stop(){
        clearInterval(timer.current);
        timer.current=null;
    }

    function reset(){
        stop();
        setState(0);
    }
    useEffect(()=>{
        return ()=>{
            clearInterval(timer.current);
            timer.current=null;
        }
    },[])
    return(
        <>
            
            <Typography>{count}</Typography>
            <Divider sx={{margin:'10px 0'}} />
            <Button onClick={start} >start / Resume</Button>
            <Button onClick={stop} >Stop</Button>
            <Button onClick={reset} >Reset</Button>
            
        </>
    )
}
export default Use_Ref
