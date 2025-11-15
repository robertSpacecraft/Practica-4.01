"use strict"

import { intervalo } from "./comenzarSaludos.js";

export function detenerSaludos() {
    const btnDetener = document.getElementById("pararSaludo");

    btnDetener.addEventListener("click", () => {
            if (intervalo !== null) {
                clearInterval(intervalo);
            }}, false
    );
}
