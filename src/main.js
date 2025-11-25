import "./css/index.css";

import { getUsers } from "./api/apifetch.js";
import { createUserList } from "./components/userLists.js";



const anchorElement = document.querySelector("#app");

// Creacion tarjeta login
/*formulario(anchorElement);

const form = document.querySelector("#loginForm");
console.log("FORMULARIO ENCONTRADO", form);


// DAMOS VALORES A LOS INPUTS, E INTRODUCIMOS LA FUNCION GETDATA (PETICION FETCH)
loginInputs(form);*/

const userList = await getUsers()
const showUserList = createUserList(userList)
anchorElement.appendChild(showUserList)




