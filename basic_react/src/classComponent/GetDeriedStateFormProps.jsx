import  { Component } from 'react'
import GetDerivedChild from './GetDerivedChild';

export class GetDeriedStateFormProps extends Component {
   constructor(props){
        super(props);
        this.state={
            name:'Mnt',
        }
        console.log("Parent Cons");
   }
   mt=()=>{
    this.setState({
        name:'Ram',
    })
    console.log("Parent- mt ");

   }
   
   
  render() {
    return (
      <>
        <GetDerivedChild name={this.state.name} />
        <h1>__________________________________________</h1>
        <h1>{ this.state.name} </h1>
        <button onClick={this.mt} >Change Name</button>
      </>
    )
  }
}

export default GetDeriedStateFormProps
