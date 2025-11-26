import "./css/index.css";

import { getUsers } from "./api/apifetch.js";
import { createUserList } from "./components/userLists.js";

const anchorElement = document.querySelector("#app");

const userListDiv = document.createElement("div")
userListDiv.setAttribute("id", "userListDivMain")
userListDiv.className="main"

const dinoDiv = document.createElement("div")
dinoDiv.setAttribute("id", "dinoDiv")
dinoDiv.className="dinoDiv"
dinoDiv.textContent="hola soy un dinosaurio"

const userList = await getUsers()
const showUserList = createUserList(userList)

userListDiv.appendChild(dinoDiv)
userListDiv.appendChild(showUserList)
anchorElement.appendChild(userListDiv)




