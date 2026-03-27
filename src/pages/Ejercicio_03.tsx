/*
Crea un componente que reciba 2 valores numericos.
El componente tambien recibe una función a ejecutarse 
Ej 
function sumar(n1, n2) { 
  return n1+n2
}

El componente tedrá que mostar el resultado de ejecutar la operación con esos 
2 numeros
*/

interface Props{
  a: number
  b: number
  funcion: (a:number,b:number) => number 
}
function Calculador({a,b, funcion}: Props){
  return funcion(a,b)
}

export default function Ejercicio_03(){

  const sumar = (a:number,b:number) => a+b
  const restar = (a:number,b:number) => a-b
  const multiplicar = (a:number,b:number) => a*b

  return <div>
      <Calculador a={4} b={7} funcion={restar}/>
    </div>
}