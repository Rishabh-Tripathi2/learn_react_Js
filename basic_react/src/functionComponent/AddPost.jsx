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
        <h2 style={{
            color:'wheat'
        }} >NEW POST</h2>
      <input style={{
            height:'30px',
            borderRadius:'10px',
            border:'none',
            outline:'none',
            boxSizing:'border-box',
            padding:'10px'
      }}  type="text" placeholder="Enter Title name" onBlur={(e)=>setTitle(e.target.value)} />
        <textarea style={{
            resize:'none',
            height:'100px',
            borderRadius:'10px',
            border:'none',
            outline:'none',
            boxSizing:'border-box',
            padding:'10px'
        }} name="" id="" placeholder="Write Description " onBlur={(e)=>setDescription(e.target.value)} required ></textarea>
        <button style={{
            height:'40px',
            borderRadius:'10px 6px',
            border:'none',
            backgroundColor: '#FF1100',
            boxShadow: '2px 2px 0px rgba(255,17,0,0.45)',
            cursor:'pointer'
        }} onClick={()=>{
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
