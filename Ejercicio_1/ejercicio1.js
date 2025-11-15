"use strict"

import { comenzarSaludos } from './functions/comenzarSaludos.js';
import { detenerSaludos  } from './functions/detenerSaludos.js';

document.addEventListener("DOMContentLoaded", () =>{
    comenzarSaludos();
    detenerSaludos();
}, false);