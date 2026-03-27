// Crea un componente boton, que al pulsarlo muestre como texto del botón
// "me has pulsado" y se ponga de color "rojo"
// al dejar de pulsarlo, vuelve a la normalidad

import { useState } from "react"

interface Props{
    children: React.ReactNode
}
function MiBoton({children}:Props){
    //let pulsado = false
    const [pulsado, setPulsado] = useState(false)
    function handlePulsado(){
        setPulsado(true)
    }
    function handleDespulsado(){
        setPulsado(false)
    }

    return <button className="text-amber-300" style={{backgroundColor: pulsado?'red':'black'}}
            onMouseDown={handlePulsado} onMouseUp={handleDespulsado} 
            onMouseLeave={handleDespulsado}>
             {pulsado?'Me has pulsado':children}
        </button>
}
export default function Ejem_09(){
    return <MiBoton> Púlsame </MiBoton>
}