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
    function deletePost(id){
        setPost(post=>post.filter(item=>item.id!==id));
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
            display:'flex',
            justifyContent:'flex-start',
            alignItems:'center',
            flexDirection:'column'
        }} >
                {
                    post.map((items,idx)=>(
                        <TodoList deletePost={deletePost}  key={idx} title={items.title} id={items.id} description={items.description} />    
                            ))
                    }
            </div>
            <hr />
            {show ? <AddPost setPostOnSubmit={setPostOnSubmit}  /> :null}
            <br />
            <button style={{
                position:'absolute',
                right:'20px',
                bottom:'50px',
                width:'50px',
                height:'50px',
                fontFamily:'monospace',
                fontSize:'40px',
                boxSizing:'border-box',
                backgroundColor: '#242424',
                color: 'white',
                border:'none',
                boxShadow:'2px 2px 10px 1px red',
                textAlign:'center',
                borderRadius:'20px 16px',
                cursor:'pointer'

            }}  onClick={()=>setShow(!show)}> + </button>
            
        </div>
  )
}

export default Todo
