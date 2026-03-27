import { use, useState, type ChangeEvent, type FormEvent } from "react"

/*
Crea un formulario en react, que se conecta al endpoint que hemos construido con 
python (flask)

Endpoint:
/api/suma
*/
export default function Ejercicio_09() {
    const [form, setForm] = useState(
        {
            num1: 0,
            num2: 0
        }
    )
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<null|string>(null)

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { value, name } = event.target
        setForm({ ...form, [name]: value })
    }

    async function handleSubmit(e:FormEvent){
        e.preventDefault()
        setLoading(true)
        try{
            // esto tiene que estar en un servicio
            const response = await fetch("http://localhost:5000/api/suma", {
                method: "POST",
                body: JSON.stringify({
                    num1: Number(form.num1),
                    num2: Number(form.num2)
                }),
                headers:{
                    "Content-Type": "application/json"
                }
            })
            
            if(!response.ok){
                throw new Error("Error en la petición al backend")
            }
            
            const data = await response.json()
            setResult(data.resultado)
        }catch(error){
            console.error("Error", error)
            setError("Error al realizar el calculo")
        }finally{
            setLoading(false)
        }
            
    }

    return <div>

        <h1>Sumador</h1>
        <form onSubmit={handleSubmit} className="flex flex-col border rounded-4xl w-1/2">
            <label>
                Numero 1:
                <input className="p-4 m-4 border" type="number" name="num1" value={form.num1} onChange={handleChange} />
            </label>
            <label>
                Numero 2:
                <input className="p-4 m-4 border" type="number" name="num2" value={form.num2} onChange={handleChange} />
            </label>
            <button disabled={loading} className="hover:bg-blue-500 p-4 m-4 border rounded-2xl bg-blue-300 text-black">Sumar</button>
        </form>
        <div>{loading?'calculando...':result}</div>
        {error &&  <div className="text-red-400">{error}</div>  }
    </div>
}