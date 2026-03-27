import { useState } from "react"

function Counter({initialValue=0}){
    const [count, setCount] = useState(initialValue)

    function handleClick(){
/*         setCount(count + 1)
        setCount(count + 1)
        setCount(count + 1) */
        setCount((prev) => prev+1)
        setCount((prev) => prev+1)
        setCount((prev) => prev+1)
    }
    return <button onClick={handleClick}>{count}</button>
}

export default function Ejem_12(){
    return <div>
        <Counter/>
    </div>
}