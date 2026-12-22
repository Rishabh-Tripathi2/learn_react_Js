import {Pencil, Trash} from 'lucide-react'
function TodoList({ title, description, deletePost,id }) {  
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
      }}
    >
      <div
        style={{
          width: "350px",
          maxWidth: "90%",
          border: "1px solid #555",
          borderRadius: "12px",
          padding: "15px 20px",
          margin: "12px 5px",
          boxSizing: "border-box",
          backgroundColor: "#242424",
          color: "white",
          boxShadow: "0px 3px 8px rgba(0,0,0,0.3)",
          overflowWrap: "break-word",
        }}
      >
        <h1
          style={{
            margin: "0 0 10px",
            fontSize: "20px",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: "15px",
            lineHeight: "1.6",
            color: "#ccc",
          }}
        >
          {description}
        </p>
      </div>
      <button
        style={{
          width: "50px",
          height: "90px",
          boxSizing: "border-box",
          borderRadius: "12px",
          backgroundColor: "#FF1018",
          color: "white",
          boxShadow: "0px 3px 8px rgba(0,0,0,0.3)",
          border: "1px solid #f90505cf",
          cursor: "pointer",
          display: 'flex',
          alignItems: 'center',
          justifyContent:'center'
        }}
        onClick={()=>deletePost(id)}
      >
        <Trash/>
      </button>
      <button
        style={{
          display: 'flex',
          justifyContent:'center',
          alignItems: 'center',
          width: "50px",
          height: "90px",
          boxSizing: "border-box",
          borderRadius: "12px",
          backgroundColor: "#C90012",
          color: "white",
          boxShadow: "0px 3px 8px rgba(0,0,0,0.3)",
          border: "1px solid #f90505cf",
          cursor: "pointer",
        }}
      >
        <Pencil />
      </button>
    </div>
  );
}

export default TodoList;
