"use strict";

// Exportamos también el identificador del intervalo
export let intervalo = null;

export function comenzarSaludos() {
    const btnSaludar = document.getElementById("comenzarSaludo");
    const divMsn = document.getElementById("divMsn");

    btnSaludar.addEventListener("click", () => {
            //Si ya tengo un intervalo activo, no lo vuelvo a crer
            if (intervalo !== null) {
                return;
            }

            intervalo = setInterval(() => {
                const h1 = document.createElement("h1");
                h1.textContent = "¡Hola Feo!";
                divMsn.appendChild(h1);
            }, 2000);
        }, false);
}
