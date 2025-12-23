import React from "react"
import DisplayProduct from "./fetching"
import { Customspinner } from "./Customspinner"
import Customcard from "./Customcards"
import "./customstyle.css"
class Counter extends React.Component{
     state={
            count:0,
            data:""
             }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrament=()=>{
        this.setState({count:this.state.count-1})
    }
    fetchproduct=()=>{
        fetch('https://fakestoreapi.com/products')
            .then(res=>res.json())            
            .then((json)=>{
                this.setState({data:json})
            })
       
    }
    render(){
        return(
            <>
             <h1>{this.state.count}</h1>
             <button onClick={this.increment}>Increment</button>
             <button onClick={this.decrament}>Decrement</button>
             <button onClick={this.fetchproduct}>Fetchproducts</button>
             {this.state.data.length>0?<div className="cardcontainer">
             {this.state.data.map(each=>
                <Customcard item={each}/>
             )}
             </div>:<Customspinner/>
            }
            </>
             
          
        )
    }
}
export default Counter