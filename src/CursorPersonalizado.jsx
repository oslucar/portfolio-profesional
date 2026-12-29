
import { useEffect, useState } from "react";

function CursorPersonalizado() {

    const [posicion, setPosicion] = useState({
        x: 0,
        y: 0
    });

    useEffect(() => {

        function moverCursor(evento) {
            setPosicion({
                x: evento.clientX,
                y: evento.clientY
            });
        }

        window.addEventListener("mousemove", moverCursor);

        return () => {
            window.removeEventListener("mousemove", moverCursor);
        }; // Eliminamos el detector cuando el componente deja de necesitarlo.

    }, []);

    return (
        <div
            className="cursor-personalizado"
            style={{
                left: `${posicion.x}px`,
                top: `${posicion.y}px`
            }}
        />
    );
}

export default CursorPersonalizado;
