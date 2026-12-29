
import {
    SiReact,
    SiJavascript,
    SiPhp,
    SiMysql,
    SiVite,
    SiReactrouter
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa6";

function Proyectos() {
    return (
        <section id="proyectos" className="proyectos">

            <div className="contenedor">

                <h2>Mis proyectos</h2>

                <p className="proyectos-descripcion">
                    Algunos de los proyectos que he desarrollado para poner en práctica
                    mis conocimientos de desarrollo web, trabajando tanto en frontend
                    como en backend.
                </p>

                <div className="proyectos-grid">

                    {/* Proyecto 1: Gestión de almacén */}
                    <article className="proyecto-card">

                        <div className="proyecto-imagen">
                            <img
                                src="/imagenes/gestion-almacen.webp"
                                alt="Aplicación de gestión de almacén"
                            />
                        </div>

                        <h3>Gestión de almacén</h3>

                        <p className="proyecto-descripcion">
                           Aplicación web para gestionar el inventario de un pequeño comercio
                           mediante operaciones CRUD (crear, consultar, modificar y eliminar productos).
                           Permite administrar categorías y marcas, así como controlar las entradas y
                           salidas de stock.
                        </p>

                        <div className="proyecto-tecnologias">
                            <SiReact title="React" />
                            <SiJavascript title="JavaScript" />
                            <SiVite title="Vite" />
                            <FaCss3Alt title="CSS" />
                            <SiPhp title="PHP" />
                            <SiMysql title="MySQL" />
                        </div>

                        <div className="proyecto-enlaces">
                            <a href="https://github.com/oslucar/gestion-almacen"
                               target="_blank"
                               rel="noreferrer">
                                Ver código
                            </a>

                            <a href="https://misproyectosweb.gamer.free/"
                               target="_blank"
                               rel="noreferrer">
                                Ver demo
                            </a>
                        </div>

                    </article>

                    {/* Proyecto 2: Tienda online */}
                    <article className="proyecto-card">

                        <div className="proyecto-imagen">
                            <img
                                src="/imagenes/tienda-online.webp"
                                alt="Aplicación de tienda online"
                            />
                        </div>

                        <h3>Tienda online</h3>

                        <p className="proyecto-descripcion">
                            Aplicación web de comercio electrónico que permite consultar un catálogo
                            de productos mediante una API externa, aplicar filtros por categoría y
                            precio, gestionar un carrito de compra y registrar pedidos en una base
                            de datos. El carrito se conserva mediante localStorage.
                        </p>

                        <div className="proyecto-tecnologias">
                            <SiReact title="React" />
                            <SiJavascript title="JavaScript" />
                            <SiVite title="Vite" />
                            <SiReactrouter title="React Router" />
                            <FaCss3Alt title="CSS" />
                            <SiPhp title="PHP" />
                            <SiMysql title="MySQL" />
                        </div>

                        <div className="proyecto-enlaces">
                            <a href="https://github.com/oslucar/tienda-online"
                               target="_blank"
                               rel="noreferrer">
                                Ver código
                            </a>

                            <a href="https://misproyectosweb.freepage.cc/?i=2#"
                               target="_blank"
                               rel="noreferrer">
                                Ver demo
                            </a>
                        </div>

                    </article>

                </div>

            </div>

        </section>
    );
}

export default Proyectos;
