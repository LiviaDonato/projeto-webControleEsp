import React, { useState, useEffect } from "react"
import { enderecoServidor } from "../../utils"

export default function TelaLED() {
    const [statusLed, setStatusLed] = useState("Desconhecido")

    const buscarStatus = async () => {
        try {
            const resposta = await fetch(`${enderecoServidor}/api/status`)
            const dados = await resposta.json()
            setStatusLed(dados.status)
        } catch (error) {
            console.log("Erro ao buscar status", error)
        }
    }

    const enviarComando = async (comando) => {
        try {
            const resposta = await fetch(`${enderecoServidor}/api/comando`, {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ comando }),
            })
            const dados = await resposta.json()
            console.log(dados.message)
            buscarStatus()
        } catch (error) {
            console.log("Erro ao enviar comando", error)
        }
    }

    useEffect(() => {
        buscarStatus()
        const intervalo = setInterval(buscarStatus, 5000)
        return () => clearInterval(intervalo)
    }, [])

    return (
        <div className="flex flex-col items-center justify-center min-h-full h-full">
            <div className="max-w-md mx-auto bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-900 rounded-3xl p-10 shadow-2xl text-white font-sans">
                <h1 className="text-4xl font-extrabold mb-8 text-center drop-shadow-lg">
                    Controle do LED
                </h1>

                <div className="bg-purple-700 bg-opacity-70 rounded-xl p-6 mb-10 text-center shadow-inner border border-purple-600">
                    <p className="text-xl">
                        Status Atual:{" "}
                        <span
                            className={`font-bold ${statusLed.toLowerCase() === "ligado"
                                    ? "text-green-400"
                                    : statusLed.toLowerCase() === "desligado"
                                        ? "text-red-400"
                                        : "text-yellow-300"
                                }`}
                        >
                            {statusLed}
                        </span>
                    </p>
                </div>

                <div className="flex justify-center gap-8">
                    <button
                        className="px-8 py-3 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 rounded-lg shadow-md font-semibold transition-colors duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-400"
                        onClick={() => enviarComando("LIGADO")}
                    >
                        Ligar
                    </button>

                    <button
                        className="px-8 py-3 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 rounded-lg shadow-md font-semibold transition-colors duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-400"
                        onClick={() => enviarComando("DESLIGADO")}
                    >
                        Desligar
                    </button>
                </div>
            </div>
        </div>
    )
}
