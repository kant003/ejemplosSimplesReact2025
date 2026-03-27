const Admin = () => <p>Soy un panel de administrador</p>
const Invitado = () => <p>Soy un panel de invitado</p>

export default function Ejem_03(){
    const isAdmin = true

    /* if(isAdmin){
        return <Admin/>
    }else{
        return <Invitado/>
    } */

    return isAdmin ? <Admin/> : <Invitado/>
}