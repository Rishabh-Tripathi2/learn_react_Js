import { Box, Button, Divider, Typography } from '@mui/material'
import { useReducer } from 'react'
function ReducerHook() {
    // const [state,dispatch]=useReducer((state,action)=>{
    //     console.log(action);
        
    //     if(action.type=="in") return state+1;
    //     else if(action.type=="Des") return state-1;
    //     else if(action.type=="re") return 0;
    //     else return state;
        
    // },0);
    // console.log(state);
    
    const [state,dispatch]=useReducer((state,action)=>{
        switch(action.type){
            case "ICount":
                return {...state,count:state.count+1}
            case "DCount":
                return {...state,count:state.count-1}
            case "Reset":
                return {...state,count:0}
            case "Cname":
                return {...state,username:action.payload}
            case "Login":
                return {...state,isLogged:!state.isLogged}
            default:
                return state;
        }
    },{
        count:0,
        username:'Hrishi',
        isLogged:true,
    });

    console.log(state);
    
  return (
    <Box>
        <Typography>{state.count}</Typography>
        <Typography> {state.username} </Typography>
        <Typography> {state.isLogged ? "Login":"Logout"} </Typography>
        <Button onClick={()=>dispatch({type:"ICount"})}>CountIn</Button>
        <Button onClick={()=>dispatch({type:"DCount"})}>CountDes</Button>
        <Button onClick={()=>dispatch({type:"Reset"})}>Count Reset</Button>
        <Divider/>
        <Button onClick={()=>dispatch({type:'Cname',payload:'Hrishabh Tripathi'})} > Change name </Button>
        <Button onClick={()=>dispatch({type:"Login"})} > {state.isLogged ? "Logout":"Login"} </Button>
    </Box>
  )
}

export default ReducerHook
