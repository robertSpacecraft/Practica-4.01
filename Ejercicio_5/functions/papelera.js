"use strict";

export function inicializarPapelera() {
    const papel = document.getElementById("papel");
    const papelera = document.getElementById("papelera");

    //Empezamos a arrastrar el papel
    papel.addEventListener("dragstart", (evento) => {
            //Arrastrando
            evento.dataTransfer.setData("text/plain", "papel");
        }, false);

    //Permito soltar encima de la papelera
    papelera.addEventListener("dragover", (evento) => {
            evento.preventDefault();
        }, false);

    //La suelto encima de la papelera
    papelera.addEventListener("drop", (evento) => {
            evento.preventDefault();

            const dato = evento.dataTransfer.getData("text/plain");

            if (dato === "papel") {
                //Cambio a papelera llena
                papelera.src = "img/papelera-llena.png";

                //Oculto la bola de papel
                papel.style.display = "none";
                const pBolaPapel = document.getElementById('bolaPapel');
                pBolaPapel.style.display = "none";
            }
        },
        false
    );
}
