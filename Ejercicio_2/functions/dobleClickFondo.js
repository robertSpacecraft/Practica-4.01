"use strict";

import { generarColorAleatorio } from "./generarColor.js";

export function inicializarDobleClickFondo() {
    document.addEventListener(
        "dblclick",
        () => {
            const color = generarColorAleatorio();
            document.body.style.backgroundColor = color;
        },
        false
    );
}
