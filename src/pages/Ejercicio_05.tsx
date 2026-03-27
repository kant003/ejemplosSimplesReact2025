import { useState } from "react"

/*
Crea un componente que simule el lanzamiento de un dado.
Al pulsar un botón, mostrará un numero aleatorio entre 1 y 6.
*/
export default function Ejercicio_05(){
    const [number, setNumber] = useState<number|null>(null)

    const handleChangeNumber = () => {
        setNumber(Math.floor( Math.random()*6+1 ) )
    }

    return <button onClick={handleChangeNumber}>
        {number || 'pulsame'}
        </button>
} 