import { Link } from "react-router-dom";
import { useUser } from "../hooks/useUser";

function Menu() {
     const { currentUser } = useUser();

    return ( 
        <nav>
            <div>{currentUser ?  currentUser?.name : 'No estas logueado'} </div>
            <ul className="">
                <li className="gap-2 flex flex-wrap">
                    <Link to="/Ejem1">Ejem01</Link>
                    <Link to="/Ejem2">Ejem02</Link>
                    <Link to="/Ejem3">Ejem03</Link>
                    <Link to="/Ejem4">Ejem04</Link>
                    <Link to="/Ejem5">Ejem05</Link>
                    <Link to="/Ejem6">Ejem06</Link>
                    <Link to="/Ejem7">Ejem07</Link>
                    <Link to="/Ejem8">Ejem08</Link>
                    <Link to="/Ejem9">Ejem09</Link>
                    <Link to="/Ejem10">Ejem10</Link>
                    
                    <Link to="/Ejercicio01">Ejerci01</Link>
                    <Link to="/Ejercicio02">Ejerci02</Link>
                    <Link to="/Ejercicio03">Ejerci03</Link>

                    <Link to="/Ejem11">Ejem11</Link>
                    <Link to="/Ejem12">Ejem12</Link>
                    <Link to="/Ejem13">Ejem13</Link>
                    <Link to="/Ejem14">Ejem14</Link>
                    <Link to="/Ejem15">Ejem15</Link>
                    <Link to="/Ejem16">Ejem16</Link>
                    <Link to="/Ejem17">Ejem17</Link>

                     <Link to="/Ejercicio04">Ejerci04</Link>
                     <Link to="/Ejercicio05">Ejerci05</Link>
                     <Link to="/Ejercicio06">Ejerci06</Link>
                     <Link to="/Ejercicio07">Ejerci07</Link>

                    <Link to="/Ejem18">Ejem18</Link>
                    <Link to="/Ejem19">Ejem19</Link>
                    <Link to="/Ejem20">Ejem20</Link>
                    <Link to="/Ejem21/44">Ejem21</Link>
                    <Link to="/Ejem22">Ejem22</Link>

                     <Link to="/Ejercicio08">Ejerci08</Link>
                    <Link to="/Ejem23">Ejem23</Link>
                    <Link to="/Ejem24">Ejem24</Link>
                     <Link to="/Ejercicio09">Ejerci09</Link>
                     <Link to="/Ejercicio10">Ejerci10</Link>
                     <Link to="/Ejercicio11">Ejerci11</Link>
                     <Link to="/Ejercicio12">Ejerci12</Link>

                     nombre
                </li>
            </ul>
        </nav>
     );
}

export default Menu;