"use strict";

export function inicializarAcordeon() {
    // Seleccionamos todos los elementos título (impares)
    const titulos = document.querySelectorAll(".titulo");

    titulos.forEach((titulo) => {
        titulo.addEventListener("click", () => {
                const contenido = titulo.nextElementSibling;

                if (contenido && contenido.classList.contains("contenido")) {
                    contenido.classList.toggle("visible");
                }
            }, false);
    });
}


