import { useState, type ChangeEvent, type FormEvent } from "react"

/*
Crea un formulario que permita guardar un post en una base de datos.
Para ello usaremos el simulador de api's jsonplaceholder, que nos permite hacer
peticiones HTTP a una url simulando el comportamiento de un api.

los datos a guardar son:
- title de tipo string
- body de tipo string


hay que lanzar una petición por POST a https://jsonplaceholder.typicode.com/posts
pasando por el body los datos del formulario
*/
export default function Ejercicio_08(){
        const [form, setForm] = useState(
                {
                    title: '',
                    body: '',
                }
            ) 
        const [error, setError] = useState('')
        const [loading, setLoading] = useState(false)

        function handleChange(event: ChangeEvent<HTMLInputElement>){
            const {value,name} = event.target
            setForm({...form,  [name]: value })
        }
    
        function handleSubmit(event:FormEvent){
            event.preventDefault()
            setLoading(true)
            // conectarme al api de jsonplaceholder
            console.log('Se envió el formulario:',form)

            setLoading(false)
        }

    return <form onSubmit={handleSubmit}  className="max-w-sm mx-auto">
        <label className="block mb-2.5 text-sm font-medium text-heading">
            Titulo:
            <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" name="title" placeholder="Inserta el titulo del post" value={form.title} onChange={handleChange}></input>
        </label>
        <label className="block mb-2.5 text-sm font-medium text-heading">
            Body:
            <input className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" name="title" placeholder="Inserta el titulo del post" name="body" placeholder="Inserta el contenido" value={form.body} onChange={handleChange}></input>
        </label>
        <button className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" disabled={loading}>Enviar {loading && 'Enviando...'}</button>
        {error && <div className="text-red-600">Hay problemas: {error}</div>}
    </form>
}