import  {  useState } from 'react'
// import Basic from './basic';


// export default function UseStateX() {
//     const [count,setCount]=useState(0);
//     const [logged,setLogged]=useState(true);
//     const [age,setAge]=useState(22);
//     console.log("Render useState X");
    
//   return (
    
    
//     <div>
//       <h1>{count}</h1>
//       <h3>{ age}</h3>
//       <h2> {logged ? "Logged in ": "Logged out"} </h2>
//     <hr /> <br />
//       <button onClick={()=>{
//         console.log("Count",count);
        
//         setCount(count+1)}} >
//         Increse 
//       </button> <br />
//       <button onClick={()=>{
//         console.log("Age",age);
//         setAge(age+1)}}>
//         Increse Age
//       </button> <br />
//       <button onClick={()=>{
//         console.log("Logged",logged);
//         setLogged(!logged)}}>
//         T-Login 
//       </button> <br /><hr />
//       <Basic/>
//     </div>
//   )
// }

export default function UseStateX(){
    const [user,setUser]=useState({
        name:'Risha',
        age:22,
        location:{
            city:'satna',
            nation:'India'
        }
    });
    return (<div>
        <h1>
            {user.name}
        </h1>
        <h3>
            {user.age}
        </h3>
        <p>
            {user.location.city },{user.location.nation}
        </p>
        <hr />
        <button onClick={()=>{
            setUser(user=>({...user,age:user.age+1}))
        }} >Age In</button>
    </div>)
}
