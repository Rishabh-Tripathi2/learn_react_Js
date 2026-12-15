import  { Component } from 'react'

export class CaputeSnap extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0,
        }
    }
    getSnapshotBeforeUpdate(prevProps,prevState){
        console.log("Before dom update");
        
        console.log("PP",prevProps);
        console.log("PS",prevState);
        return null;
        
    }
    componentDidUpdate(prevProps,prevState,snapshot){
        console.log("After dom Update");
        
        console.log("CNSp",snapshot);
        
    }
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>

        <button onClick={()=>{
            this.setState({count:this.state.count+1})
        }} >Ince</button>
      </div>
    )
  }
}

export default CaputeSnap
