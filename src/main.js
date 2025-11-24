import "./css/index.css";
import { formulario } from "./components/form.js";
import { loginInputs } from "./utils/addEventListener.js";
import { moveAnimationEntrada } from "./utils/movieAnimation.js";

const anchorElement = document.querySelector("#app");

// Creacion tarjeta login
formulario(anchorElement);

const form = document.querySelector("#loginForm");
console.log("FORMULARIO ENCONTRADO", form);


// DAMOS VALORES A LOS INPUTS, E INTRODUCIMOS LA FUNCION GETDATA (PETICION FETCH)
loginInputs(form);





  







