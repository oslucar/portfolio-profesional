
import { ArrowDownRight, Code2, Download } from "lucide-react";

function Hero() {
    return (
        <section className="hero" id="inicio">
            <div className="contenedor hero-inner">

                {/* Presentación */}
                <div className="hero-content">

                    <div className="hero-etiqueta">
                        <h2>           {/* split ->  ["Ó", "s", "c", "a", "r", " ", "L", "u", "c", "í", "a"] */}
                            {"Óscar Lucía".split("").map((letra, indice) => (                               
                                <span
                                    key={indice}               {/*0 * 0.16; 1 * 0.16; 2 * 0.16
                                                                 Son los tiempos de espera antes de comenzar
                                                                 la animación de cada letra. Después entra
                                                                 en juego el CSS*/}
                                    style={{ animationDelay: `${indice * 0.16}s` }}
                                >         {/*animationDelay es una propiedad CSS*/}
                                    {letra === " " ? "\u00A0\u00A0" : letra}
                                </span>
                            ))}
                        </h2>
                        <span>PORTFOLIO · DESARROLLADOR WEB</span>
                    </div>

                    <p className="hero-description">
                        Me apasiona el desarrollo web y disfruto trabajando
                        tanto en el frontend como en el backend. Utilizo React
                        y JavaScript para crear interfaces dinámicas, y PHP
                        y MySQL para desarrollar la lógica y gestionar los
                        datos de las aplicaciones. Me interesa seguir creciendo
                        como desarrollador <strong className="hero-fullstack">
                            Full Stack.
                        </strong>
                    </p>

                    <div className="hero-actions">

                        <a
                            href="/documentos/CV_Oscar_Lucia.pdf"
                            download
                            className="hero-cv"
                        >
                            <Download size={19} />
                            Descargar CV
                        </a>

                        <a href="#sobre-mi" className="hero-link">
                            Conóceme un poco más
                            <ArrowDownRight size={19} />

                        </a>
                    </div>

                </div>

                {/* Composición gráfica */}
                <div className="hero-visual">

                    <div className="hero-decoration">
                        <Code2 size={30} />
                        <div className="imagen-propia">
                            <img
                                src="/imagenes/oscar3.webp"
                                alt="Retrato de Óscar"
                            />
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

export default Hero;

