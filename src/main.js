
import "./css/index.css";
//import { formulario } from "./components/form.js";
//import { loginInputs } from "./utils/addEventListener.js";
import { getUsers } from "./utils/apifetch.js";
import { createUserList } from "./components/userLists.js";
import usuarios from "./components/bdMoqueadaFalsa.js";

const anchorElement = document.querySelector("#app");

// Creacion tarjeta login
/*formulario(anchorElement);

const form = document.querySelector("#loginForm");
console.log("FORMULARIO ENCONTRADO", form);


// DAMOS VALORES A LOS INPUTS, E INTRODUCIMOS LA FUNCION GETDATA (PETICION FETCH)
loginInputs(form);*/
const userList = createUserList(usuarios)
anchorElement.appendChild(userList)




