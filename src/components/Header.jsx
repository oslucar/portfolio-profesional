import { Mail } from "lucide-react";

function Header() {

    return (

        <header className="site-header">

            <div className="contenedor header-inner">            

                {/* Navegación */}
                <nav className="nav-links">

                    <a href="#proyectos">Proyectos</a>

                    <a href="#sobre-mi">Sobre mí</a>

                    <a href="#tecnologias">Tecnologías</a>                  

                    <a href="#contacto" className="nav-contact" aria-label="Contacto" title="Contacto">
                        Contacto
                        <Mail size={25} strokeWidth={2} />
                    </a>

                </nav>

            </div>

        </header>

    );

}

export default Header;