import  { Component } from 'react'

export class  ProductCard extends Component {
    constructor(props){
        super(props);
    }
    shouldComponentUpdate(nextstate,nextprops){
        console.log(this.props.product);
        if(nextstate.product!==this.props.product) return true;
        return false;
    }
  render() {
    console.log(this.props.product.id);
    
    return (
      <div style={{
        border:'2px solid black',
        borderRadius:'10px 20px',
        width:'100px',
        margin:'10px'
      }}>
        <h1>{this.props.product.id} </h1>
        <h2>{this.props.product.name}</h2>
        <p>{this.props.product.price}</p>
            
      </div>
    )
  }
}

export default ProductCard
