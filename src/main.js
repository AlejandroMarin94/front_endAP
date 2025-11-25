import "./css/index.css";

import { getUsers } from "./api/apifetch.js";
import { createUserList } from "./components/userLists.js";

const anchorElement = document.querySelector("#app");

const userListDiv = document.createElement("div")
userListDiv.setAttribute("id", "userListDivMain")

const userList = await getUsers()
const showUserList = createUserList(userList)

userListDiv.appendChild(showUserList)
anchorElement.appendChild(userListDiv)




