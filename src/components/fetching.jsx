import Customcard from "./Customcards"
import "./customstyle.css"
let data=""
await fetch("https://fakestoreapi.com/products?limit=10")
.then((data)=>data.json()).then((jsondata)=>{data=jsondata})
console.log(data)
function DisplayProduct(){
   return(
    <div style={{display:"flex"}}>
     <div>jbrhfhih</div>
     <div>jbrhfhih</div>
     <div>jbrhfhih</div>
     <div>jbrhfhih</div>
     <div>jbrhfhih</div>
     <div>jbrhfhih</div>

    </div>
   )
}
export default DisplayProduct