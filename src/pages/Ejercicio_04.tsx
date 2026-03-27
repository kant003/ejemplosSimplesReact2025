import { useState } from "react"

/*
Crea un componente que muestre un texto y un botón.
Cuando se pulse el botón, el texto desaparecerá.
Si se vuelve a pulsar el botón el texto aparecerá. 
Y así continuamente, a modo de toggle.

*/
export default function Ejercicio_04(){
    const [visible, setVisible] = useState(true)

    const handleToggle = () => setVisible(!visible)
    
    return <div>
        { visible && <div>Esto es un texto cualquiera</div>  }
        <button onClick={handleToggle}>Toggle</button>
    </div>
}