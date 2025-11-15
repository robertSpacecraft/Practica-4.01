"use strict";

export function inicializarLocalizadorRaton() {
    const salida = document.getElementById("posicionRaton");

    document.addEventListener("mousemove", (evento) => {
            const x = evento.clientX;
            const y = evento.clientY;

            salida.textContent = `Posición del ratón: X=${x} px, Y=${y} px`;
        }, false);
}
