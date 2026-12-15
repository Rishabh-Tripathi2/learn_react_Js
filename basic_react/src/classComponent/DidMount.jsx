import  { Component } from 'react'

export class DidMount extends Component {
    constructor(props){
        super(props);
        this.state={
            users:[],
            loading:true,
        }
    }
    async componentDidMount(){
        try {
            const reponse=await fetch("https://jsonplaceholder.typicode.com/posts");
            const data=await reponse.json();
            if(!reponse.ok) throw new Error("Something went wrong");
            this.setState({
                users:data,
                loading:false
            })
        } catch (error) {
            this.setState({
                loading:false
            })
            alert(error);
        }

    }
  render() {
    if(this.state.loading) return <h1>Loading</h1>
    return (
      <div>
        {
            this.state.users.map((data,key)=>{

               return <div key={key} style={{
                    border:'1px solid red',
                    margin:'10px'
                }}>
                    <h1>{data.title}</h1>
                    <p>{data.body}</p>
                </div>
                
            })
        }
      </div>
    )
  }
}

export default DidMount
