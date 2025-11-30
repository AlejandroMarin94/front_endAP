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
/*
const userListDiv = document.createElement("div")
userListDiv.setAttribute("id", "userListDivMain")
userListDiv.className="main"
*/


const form = document.querySelector("#loginForm");
console.log("FORMULARIO ENCONTRADO", form);


// DAMOS VALORES A LOS INPUTS, E INTRODUCIMOS LA FUNCION GETDATA (PETICION FETCH)
loginInputs(form);

/*

const userList = await getUsers()
const showUserList = createUserList(userList)

userListDiv.appendChild(dinoDiv)
userListDiv.appendChild(showUserList)
anchorElement.appendChild(userListDiv)
*/





