import { Component } from 'react'

export class GetDerivedChild extends Component {
    constructor(props){
        super(props);
        this.state={
            name:props.name,
        }
        console.log("Child -const",this.state.name);
    }
    static getDerivedStateFromProps(props,state){
        if(state.name!=props.name){
            console.log("child getDi",state.name);
            return {
                name: props.name
            };
        }
        else {
            console.log("Child getDi Chan",state.name);
        return null;
        }
    }
  render() {
    console.log('Render');
    
    return (
      <h1>
        Name:{    this.state.name  }
      </h1>
    )
  }
}

export default GetDerivedChild
