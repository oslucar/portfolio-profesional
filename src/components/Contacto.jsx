
import { Mail } from "lucide-react";

function Contacto() {
    return (
        <section className="contacto" id="contacto">
            <div className="contenedor">
                <div className="contacto-contenido">

                    <span className="contacto-etiqueta">
                        CONTACTO
                    </span>

                    <h2>¿Hablamos?</h2>

                    <p>
                        Estoy interesado en nuevas oportunidades
                        profesionales y en seguir creciendo como
                        desarrollador web. Si quieres conocer más
                        sobre mi trabajo, estaré encantado de hablar contigo.
                    </p>

                    <a
                        href="mailto:oscar.lucia.dev@gmail.com"
                        className="contacto-boton"
                    >
                        <Mail size={20} />
                        Escríbeme
                    </a>

                </div>
            </div>
        </section>
    );
}

export default Contacto;
