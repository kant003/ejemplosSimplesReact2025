interface Props{
    children: React.ReactNode
}
function MiComponente({children}: Props){
    return <div>{children}</div>
}


export default function Ejem_08(){
    return <MiComponente>
        <strong>hola!!</strong>
    </MiComponente>
}