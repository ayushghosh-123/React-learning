import { useState } from "react"

export function Counter(){
    // generic use 
    const [count, setCount] = useState<number>(0)

    return (
        <div>
            <p>Cups Orders {count}</p>
            <button
            onClick={()=> setCount((c)=> c+1)}>
                Order one more 
            </button>
        </div>
    )
}