import "./css/index.css";

import { cardLogin } from "./components/form.js";
import { loginInputs } from "./utils/addEventListener.js";

/*
import { getUsers } from "./api/apifetch.js";
import { createUserList } from "./components/userLists.js";
*/



const anchorElement = document.querySelector("#app");


// Creacion tarjeta login
cardLogin(anchorElement);



const form = document.querySelector("#loginForm");
console.log("FORMULARIO ENCONTRADO", form);


// DAMOS VALORES A LOS INPUTS, E INTRODUCIMOS LA FUNCION GETDATA (PETICION FETCH)
/*loginInputs(form);*/







