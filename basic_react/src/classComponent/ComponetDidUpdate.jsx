import  { Component } from 'react'

export class ComponetDidUpdate extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0,
        }

    }
    componentDidUpdate(prevProps,prevState,snapshot){
        console.log("Component Update",prevState.count);
        console.log(prevProps,snapshot);
        
        
    }
  render() {
    return (
      <>
        {this.state.count}
        <button onClick={()=>{
            this.setState({count:this.state.count+1})
        }} >Ince</button>
      </>
      
    )
  }
}

export default ComponetDidUpdate
