import { useRef, useState } from "react"

function DraggableBox(){
    const [position ,setPosition] = useState({x:0, y:0})
    const [dragging, setDragging] = useState(false)

    let offsetRef = useRef({x:0,y:0})
  
    function handleMouseDown(e: React.MouseEvent<HTMLDivElement, MouseEvent>){
        setDragging(true)

        offsetRef.current = {x: e.clientX - position.x,  y: e.clientY - position.y}

        document.addEventListener('mouseup', handleMouseUp)
        document.addEventListener('mousemove', handleMouseMove)
    }

    function handleMouseMove(e: MouseEvent){
        const newX = e.clientX - offsetRef.current.x
        const newY = e.clientY - offsetRef.current.y
        // conseguir que no pueda salir fuera del div padre
        setPosition({x:newX, y:newY})
    }

    function handleMouseUp(e: MouseEvent){
        setDragging(false)

        document.removeEventListener('mouseup', handleMouseUp)
        document.removeEventListener('mousemove', handleMouseMove)
    }


    return (
       
            <div
                onMouseDown={handleMouseDown}
                style={{
                backgroundColor: dragging?"#c88310":"#FAC898",
                position: "absolute",
                width:100,
                height:100,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "black",
                userSelect: "none",
                cursor: "grab",
                borderRadius: 8,
                top: position.y,
                left: position.x
            }}>
                Arrástrame
            </div>
 
    )
}

export default function Ejem_24(){
    
  
    return  <div style={{
            backgroundColor: "#8c8c8c",
            width:"100vw",
            height:"100vh",
            position: "relative",
            overflow: "hidden"
        }}>
            <DraggableBox />
            <DraggableBox />
            <DraggableBox />
    </div>
}