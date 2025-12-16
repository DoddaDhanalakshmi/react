import React from "react"
class Counter extends React.Component{
     state={
            count:0
             }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrament=()=>{
        this.setState({count:this.state.count-1})
    }
    render(){
        return(
            <>
             <h1>{this.state.count}</h1>
             <button onClick={this.increment}>Increment</button>
             <button onClick={this.decrament}>Decrement</button>
            </>
        )
    }
}
export default Counter