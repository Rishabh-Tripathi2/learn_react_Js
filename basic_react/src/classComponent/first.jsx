import React from "react";

class First extends React.Component {
    constructor(props){
        super(props);
        // this.state={
        //     name:'Rishab',
        //     age:21
        // }
        this.state={
            count:0
        }
    }
    increse=()=>{
        // this.state.count=this.state.count+1; // direct pass  react not pass render change signal
        // console.log(this);
        this.setState((prestate)=>({
            count:prestate.count+1,
        }))
        this.setState((prestate)=>({
            count:prestate.count+1,
        }))
        this.setState((prestate)=>({
            count:prestate.count+1,
        }))
        
    }

    increse1=()=>{
        this.setState({
                count:this.state.count+1,
                },

                ()=>{  // update after works
                    console.log(this.state.count);

                })
        console.log(this.state.count);
        
    }
    render() {
        
        
        return (
            <>
                
                {/* <h2>Hello   {this.state.name}</h2>
                <p>Your age is {this.state.age}</p> */}
                <h5>
                    {
                        this.props.id
                    }
                </h5>
                <h1>
                    {
                        this.state.count
                    }
                </h1>
                <button onClick={this.increse} >Increse</button>

                
            </>
        );
    }
}

export default First;