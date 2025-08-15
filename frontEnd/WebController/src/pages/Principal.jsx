import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import TelaLED from './TelaLED';
import BoiaStatus from "./BoiaStatus";
import { AiFillAlert } from "react-icons/ai";
import { MdMenu, MdClose } from "react-icons/md";

export default function Principal() {
    const [menuAberto, setmenuAberto] = useState(false);
    const location = useLocation();

    // Fechar menu ao mudar rota (mobile)
    useEffect(() => {
        setmenuAberto(false);
    }, [location]);

    return (
        <div
            className="
        flex h-screen font-sans 
        bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100
        animate-gradientBackground
        overflow-hidden
        "
            style={{ transition: "background-position 10s ease infinite" }}
        >
            {/* Sidebar Responsivo */}
            <section
                className={`
            fixed z-40 inset-y-0 left-0 transform 
            md:relative md:translate-x-0
            w-72 bg-gradient-to-b from-purple-700 via-purple-900 to-indigo-900 
            text-white p-6 shadow-xl rounded-tr-3xl rounded-br-3xl
            transition-transform duration-500 ease-in-out
            ${menuAberto ? "translate-x-0 animate-pulseMenu" : "-translate-x-full"}
            `}
            >
                <div className="flex justify-between items-center mb-10">
                    <span className="text-2xl font-extrabold tracking-wide drop-shadow-lg select-none">
                        🌟 Menu
                    </span>
                    <button
                        className="md:hidden text-white hover:text-purple-300 transition-colors"
                        onClick={() => setmenuAberto(false)}
                        aria-label="Fechar menu"
                    >
                        <MdClose className="w-7 h-7" />
                    </button>
                </div>

                <nav className="flex flex-col gap-5">
                    <Link
                        to="/telaLED"
                        className={`
                flex items-center gap-3 px-4 py-3 rounded-xl shadow-md font-semibold text-lg
                transition-transform duration-300 ease-in-out
                hover:scale-105 hover:bg-purple-600 hover:shadow-lg hover:brightness-110
                active:scale-95 active:bg-purple-800 active:shadow-inner
                ${location.pathname === "/telaLED"
                                ? "bg-purple-800 shadow-lg brightness-110"
                                : ""
                            }
            `}
                    >
                        <AiFillAlert
                            className={`
                w-6 h-6 text-yellow-300 transition-colors duration-300
                ${location.pathname === "/telaLED" ? "text-yellow-400" : ""}
                `}
                        />
                        <span>Controle do LED</span>
                    </Link>
                    <Link
                        to="/boiaStatus"
                        className={`
                flex items-center gap-3 px-4 py-3 rounded-xl shadow-md font-semibold text-lg
                transition-transform duration-300 ease-in-out
                hover:scale-105 hover:bg-purple-600 hover:shadow-lg hover:brightness-110
                active:scale-95 active:bg-purple-800 active:shadow-inner
                ${location.pathname === "/boiaStatus"
                                ? "bg-purple-800 shadow-lg brightness-110"
                                : ""
                            }
            `}
                    >
                        <AiFillAlert
                            className={`
                w-6 h-6 text-yellow-300 transition-colors duration-300
                ${location.pathname === "/boiaStatus" ? "text-yellow-400" : ""}
                `}
                        />
                        <span>Sensor Boia</span>
                    </Link>

                </nav>
            </section>

            {/* Conteúdo principal */}
            <section
                className="
            flex-1 p-8 md:p-12 bg-white rounded-l-3xl overflow-auto shadow-lg
            flex flex-col
            transition-shadow duration-500 ease-in-out
            hover:shadow-2xl
        "
            >
                <header className="mb-8 flex items-center justify-between">
                    <button
                        className="text-purple-700 md:hidden focus:outline-none hover:text-purple-900 transition-colors duration-300 ease-in-out transform hover:scale-110 active:scale-95"
                        onClick={() => setmenuAberto(true)}
                        aria-label="Abrir menu"
                    >
                        <MdMenu className="w-8 h-8" />
                    </button>

                    <h1 className="text-3xl font-bold text-purple-900 drop-shadow-md select-none">
                        Painel Principal
                    </h1>
                </header>

                <main
                    className="
            bg-purple-50 rounded-2xl p-8 shadow-inner min-h-[70vh]
            transition-all duration-500 ease-in-out
            hover:shadow-purple-300/40
            "
                >
                    <Routes>
                        <Route path="/telaLED" element={<TelaLED />} />
                        <Route path="/boiaStatus" element={<BoiaStatus />} />
                    </Routes>
                </main>
            </section>

            {/* Styles animados custom (adicionar no index.css ou similar) */}
            <style>{`
        @keyframes pulseMenu {
            0%, 100% {
            box-shadow: 0 0 10px 3px rgba(128, 90, 213, 0.6);
            }
            50% {
            box-shadow: 0 0 20px 6px rgba(128, 90, 213, 0.9);
            }
        }

        .animate-pulseMenu {
            animation: pulseMenu 2.5s infinite ease-in-out;
        }

        @keyframes gradientBackground {
            0% {background-position: 0% 50%;}
            50% {background-position: 100% 50%;}
            100% {background-position: 0% 50%;}
        }

        .animate-gradientBackground {
            background-size: 200% 200%;
            animation: gradientBackground 15s ease infinite;
        }
        `}</style>
        </div>
    );
}
