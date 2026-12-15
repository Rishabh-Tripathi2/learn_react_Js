import  { Component } from 'react'

export class StateSet extends Component {
    constructor(props){
        super(props);
        // this.state={
        //     name:'RIs',
        //     age:21,
        //     location:'Satna'
        // }
        this.state={
            infir:{
                name:'Rishabh',
                age:21
            },
            
            location:{
                city:'sayna',
            }
        }
        console.log(this.state);
        
    }
    increase=()=>{
        this.setState({
            name:'Ram'
        })
    }
    increase2=()=>{
        console.log('dkjbfhdb');
        
        this.setState((prestate)=>({
            infir: {
                ...prestate.infir,
                age: 23
            }
        }),()=>{
            console.log(this.state);
            
        });
        
    }
  render() {
    return (
      <>
            {/* <h1>
                {
                    this.state.name +"  " +this.state.age +"  "+this.state.location
                }
            </h1> */}
            <button onClick={this.increase2} >ClickUpdate</button>
      </>
    )
  }
}

export default StateSet
