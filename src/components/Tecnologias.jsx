
import {
    SiHtml5,
    SiJavascript,
    SiReact,
    SiVite,
    SiPhp,
    SiMysql,
    SiGit,
    SiGithub
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa6";
import { Database, Terminal, CodeXml } from "lucide-react";

function Tecnologias() {
    return (
        <section className="tecnologias" id="tecnologias">

            <div className="contenedor">

                <h2>Tecnologías</h2>

                <p className="tecnologias-descripcion">
                    Tecnologías y herramientas que he utilizado
                    durante mi formación y en el desarrollo de
                    mis proyectos.
                </p>

                <div className="tecnologias-grid">

                    {/* FRONTEND */}
                    <article className="tecnologia-grupo">

                        <h3>Frontend</h3>

                        <div className="tecnologia-lista">

                            <div className="tecnologia-item">
                                <SiHtml5 color="#E34F26" />
                                <span>HTML</span>
                            </div>

                            <div className="tecnologia-item">
                                <FaCss3Alt color="#1572B6" />
                                <span>CSS</span>
                            </div>

                            <div className="tecnologia-item">
                                <SiJavascript color="#F7DF1E" />
                                <span>JavaScript</span>
                            </div>

                            <div className="tecnologia-item">
                                <SiReact color="#61DAFB" />
                                <span>React</span>
                            </div>

                            <div className="tecnologia-item">
                                <SiVite color="#646CFF" />
                                <span>Vite</span>
                            </div>

                        </div>

                    </article>

                    {/* BACKEND */}
                    <article className="tecnologia-grupo">

                        <h3>Backend</h3>

                        <div className="tecnologia-lista">

                            <div className="tecnologia-item">
                                <SiPhp color="#777BB4" />
                                <span>PHP</span>
                            </div>

                            <div className="tecnologia-item">
                                <SiMysql color="#4479A1" />
                                <span>MySQL</span>
                            </div>

                            <div className="tecnologia-item">
                                <Database color="#263650" />
                                <span>SQL</span>
                            </div>

                        </div>

                    </article>

                    {/* HERRAMIENTAS */}
                    <article className="tecnologia-grupo">

                        <h3>Herramientas</h3>

                        <div className="tecnologia-lista">

                            <div className="tecnologia-item">
                                <SiGit color="#F05032" />
                                <span>Git</span>
                            </div>

                            <div className="tecnologia-item">
                                <SiGithub color="#263650" />
                                <span>GitHub</span>
                            </div>

                            <div className="tecnologia-item">
                                <CodeXml color="#007ACC" />
                                <span>VS Code</span>
                            </div>

                            <div className="tecnologia-item">
                                <Terminal color="#5391FE" />
                                <span>PowerShell</span>
                            </div>

                        </div>

                    </article>

                </div>

            </div>

        </section>
    );
}

export default Tecnologias;
