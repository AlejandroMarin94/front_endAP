import { moveAnimationEntrada } from "../utils/movieAnimation";
import { getUsers } from "../api/apifetch";
import { createUserList } from "./userLists";


export async function viewPpalAdminPanel(container, imgMove) {
  container.className = "appContainer";
  container.innerHTML = "";

  const dinoContainer = document.createElement("div");
  dinoContainer.className = "dinoContainer";
///////////////////////////AQUI METEMOS EL ARRAY DE USUARIOS EN MAIN CONTAINER
  const mainContainer = document.createElement("div");
  mainContainer.className = "mainContainer";
  const userList = await getUsers()
  
const showUserList = createUserList(userList)
mainContainer.appendChild(showUserList)

  moveAnimationEntrada(imgMove);
  dinoContainer.appendChild(imgMove);

  container.appendChild(dinoContainer);
  container.appendChild(mainContainer);
}
