import Customcard from "./Customcards"
import "./customstyle.css"
let data=""
await fetch("https://fakestoreapi.com/products?limit=10")
.then((data)=>data.json()).then((jsondata)=>{data=jsondata})
console.log(data)
function DisplayProduct(){
   return(
    <div className="cardcontainer">
        {data.map((each)=>
        <div>
            <Customcard item={each}/>
             {/* <img src={each.image} alt="" width="100px" />
            <h4>{each.title}</h4>
            <p>{each.description}</p> */}
            
        </div>
       ) }
    </div>
   )
}
export default DisplayProduct