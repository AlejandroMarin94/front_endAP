import { moveAnimationEntrada } from "../utils/movieAnimation";
import { getUsers } from "../api/apifetch";
import { createUserList } from "./userLists";
import { newUser } from "./newUser";
import { logOutButton } from "../utils/logOutButton";

export async function viewPpalAdminPanel(container, imgMove) {
  container.className = "appContainer";
  container.innerHTML = "";

  const dinoContainer = document.createElement("div");
  dinoContainer.className = "dinoContainer";
  dinoContainer.id = "dinoContainer";

  
  const logOutBtn = document.createElement("button");
  logOutBtn.className = "logOutButtonDino";
  logOutBtn.textContent ="Logout"
  ///////////////////////////AQUI METEMOS EL ARRAY DE USUARIOS EN MAIN CONTAINER
  const mainContainer = document.createElement("div");
  mainContainer.className = "mainContainer";
  mainContainer.id = "mainContainer";
  const userList = await getUsers();

  const buttonNewUser = document.createElement("button");
  buttonNewUser.className = "buttonNewUser";
  buttonNewUser.textContent = "Añadir usuario";

  buttonNewUser.addEventListener("click", () => {
    const formNewUser = document.querySelector("#formNewUser");
    let buttonAtrasPanelUsuarios = document.querySelector(
      ".buttonAtrasPanelUsuarios"
    );
    if (!buttonAtrasPanelUsuarios) {
      const buttonAtrasPanelUsuarios = document.createElement("button");
      buttonAtrasPanelUsuarios.className = "buttonAtrasPanelUsuarios";
      buttonAtrasPanelUsuarios.textContent = "Panel Usuarios";

      buttonAtrasPanelUsuarios.addEventListener("click", async () => {
        const cleanMessage = document.querySelector("#messageCreateUser");
        cleanMessage.innerHTML = "";

        mainContainer.classList.remove("hidden");
        const formNewUser = document.querySelector("#formNewUser");
        if (formNewUser) formNewUser.remove();

        const userList = await getUsers();
        const showUserList = createUserList(userList);
        buttonAtrasPanelUsuarios.remove();
        mainContainer.innerHTML = "";
        mainContainer.appendChild(showUserList);
      });

      dinoContainer.appendChild(buttonAtrasPanelUsuarios);
    }

    if (mainContainer) {
      mainContainer.classList.add("hidden");
    }
    if (!formNewUser) {
      newUser(container);
    }
  });

  const showUserList = createUserList(userList);
  mainContainer.appendChild(showUserList);

  moveAnimationEntrada(imgMove);
  logOutButton(logOutBtn, container)
  
  dinoContainer.appendChild(buttonNewUser);


  dinoContainer.appendChild(imgMove);
      dinoContainer.appendChild(logOutBtn)


  container.appendChild(dinoContainer);
  container.appendChild(mainContainer);
}
