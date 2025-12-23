import { useEffect, useState } from "react"

function Counter(){
    const [count,setCount]=useState(0)
    const [trigger,settrigger]=useState(false)
    const handlestart=()=>{
        settrigger(true)
    }
    const handlestop=()=>{
        settrigger(false)
    }
    const handlereset=()=>{
        setCount(0)
        settrigger(false)
    }
    useEffect(()=>{
       
        let id
        if(trigger){
            id=setInterval(()=>{
                setCount(prev=>prev+1)
            },1000)
        }
        return()=>{
            clearInterval(id)
        }

    },[trigger])
    return(
        <>
        <h1>count:{count}</h1>
        <button onClick={handlestart}>start</button>
        <button onClick={handlereset}>reset</button>
        <button onClick={handlestop}> end </button>
        </>
    )
}
export default Counter