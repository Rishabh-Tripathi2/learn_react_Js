import  { useState } from 'react'
import TodoList from './TodoList';
import AddPost from './AddPost';


function Todo() {
    const [post,setPost]=useState([{
        id:1,
        title:"Something else",
        description:"Anything write",
    }]);
    const [show,setShow]=useState(false);
    function setPostOnSubmit(data){
        setPost(post=>[...post,data]);
        setShow(show=>!show);
    }
  return (
        <div style={{
           width: '100%',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        boxSizing: 'border-box',
        position: 'relative'
        }} >
            <div style={{
            width: '500px',
            maxWidth: '100%',
            height: '500px',
            border: '1px solid gray',
            borderRadius: '15px',
            padding: '20px',
            boxSizing: 'border-box',
            overflowY: 'auto',
            overflowX: 'hidden',
        }} >
                {
                    post.map((items,idx)=>(
                        <TodoList  key={idx} title={items.title} description={items.description} />    
                            ))
                    }
            </div>
            <hr />
            {show ? <AddPost setPostOnSubmit={setPostOnSubmit}  /> :null}
            <br />
            <button onClick={()=>setShow(!show)}>
                Add Post
            </button>
        </div>
  )
}

export default Todo
