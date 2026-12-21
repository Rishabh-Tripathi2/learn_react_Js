import { useState } from "react"


function AddPost({setPostOnSubmit}) {
    const [title,setTitle]=useState("");
    const [description,setDescription]=useState("");

    
  return (
    <div style={{
        position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '400px',
    maxWidth: '90%',
    border: '2px solid wheat',
    borderRadius: '15px',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    boxSizing: 'border-box',
    gap: '12px',
    zIndex: 1000,
    backgroundColor: '#222',
    boxShadow: '3px 3px 15px wheat'
    }}>
      <input type="text" placeholder="Inter Title" onBlur={(e)=>setTitle(e.target.value)} />
        <textarea style={{
            resize:'none',
            height:'100px'
        }} name="" id="" placeholder="Write Description " onBlur={(e)=>setDescription(e.target.value)} ></textarea>
        <button onClick={()=>{
            const data={
                id:Date.now(),
                title,
                description,
            }
            setPostOnSubmit(data);
        }} > Post</button>
    </div>
  )
}

export default AddPost
