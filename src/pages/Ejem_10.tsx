import { useState } from "react"

export default function Ejem_10({initialValue=200}){
    const [numero, setNumero] = useState(initialValue)

    function handleIncrement(){
        setNumero(numero+1) 
    }

    return <>
        {numero}
        <button onClick={handleIncrement} >Incrementar</button>
        <button onClick={ () => setNumero(numero - 1)   } >Decrementar</button>
    </>
}