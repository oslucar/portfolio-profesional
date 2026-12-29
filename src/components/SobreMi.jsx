
function SobreMi() {
    return (
        <section className="sobre-mi" id="sobre-mi">

            <div className="contenedor">

                <div className="sobre-mi-contenido">

                    {/* Texto principal */}
                    <div className="sobre-mi-texto">

                        <span className="sobre-mi-etiqueta">
                            UN POCO SOBRE MÍ
                        </span>

                        <h2>Conocer, comprender y seguir aprendiendo</h2>

                        <p>
                            He completado el ciclo de Desarrollo de Aplicaciones
                            Web (DAW), una formación que me ha permitido adquirir
                            una base en programación y desarrollo de aplicaciones web.
                        </p>

                        <p>
                            Durante este recorrido he desarrollado proyectos
                            propios para poner en práctica mis conocimientos,
                            trabajando tanto en el frontend como en el backend.
                        </p>

                        <p>
                            Soy consciente de que el desarrollo de software está
                            evolucionando y de que herramientas como la inteligencia
                            artificial están cambiando la forma de programar.
                            He utilizado ChatGPT 5 como apoyo en mis proyectos,
                            pero considero fundamental comprender el código,
                            entender la lógica de las soluciones y ser capaz
                            de explicar cómo funciona una aplicación.
                        </p>

                        <p>
                            Mi objetivo es seguir aprendiendo, adaptarme a las
                            nuevas herramientas y continuar creciendo
                            profesionalmente como desarrollador web.
                        </p>

                    </div>

                    {/* Ideas clave */}
                    <div className="sobre-mi-destacados">

                        <div className="sobre-mi-item">
                            <span>01</span>
                            <h3>Comprender</h3>
                            <p>Entender el código y la lógica detrás de cada solución.</p>
                        </div>

                        <div className="sobre-mi-item">
                            <span>02</span>
                            <h3>Adaptarme</h3>
                            <p>Incorporar nuevas herramientas y tecnologías.</p>
                        </div>

                        <div className="sobre-mi-item">
                            <span>03</span>
                            <h3>Aprender</h3>
                            <p>Seguir creciendo y mejorando como desarrollador.</p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default SobreMi;
