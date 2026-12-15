import  { Component } from 'react'

export class ShouldMount extends Component {
    constructor(props){
        super(props);
        this.state={
            count:0,
        }

    }
    shouldComponentUpdate(nextprops,nextState){
        console.log("c",this.state.count);
        console.log('n',nextState.count);
        if(nextState.count>10)
            return false;

        return true;
        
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

export default ShouldMount
