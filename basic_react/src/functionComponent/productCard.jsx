

function ProductCard(props) {
    console.log("BasicCard");
    
  return (
    <div style={{
        border:'1px solid red',
        width:'300px',
        borderRadius:'10px',
        margin:'10px',

    }}>
      <h1>{props.item?.title}</h1>
      <p>{props.item?.price}</p>
      <p>{props.item?.description}</p>
    </div>
  )
}

export default ProductCard
