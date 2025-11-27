import { moveAnimationEntrada } from "../utils/movieAnimation";

export function viewPpalAdminPanel(container, imgMove) {
  container.className = "appContainer";
  container.innerHTML = "";

  const dinoContainer = document.createElement("div");
  dinoContainer.className = "dinoContainer";
///////////////////////////AQUI METEMOS EL ARRAY DE USUARIOS EN MAIN CONTAINER
  const mainContainer = document.createElement("div");
  mainContainer.className = "mainContainer";
  mainContainer.textContent = "AQUI VA LA LISTA DE USUARIOS";

  moveAnimationEntrada(imgMove);
  dinoContainer.appendChild(imgMove);

  container.appendChild(dinoContainer);
  container.appendChild(mainContainer);
}
