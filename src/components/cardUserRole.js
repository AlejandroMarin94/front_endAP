import { logOutButton } from "../utils/logOutButton";
import { moveAnimationEntrada } from "../utils/movieAnimation";

export function viewUserRole(userData, container, img) {
  const containerPpal = document.createElement("div");
  containerPpal.className = "containerUserRole";

  const containerWelcome = document.createElement("div");
  containerWelcome.className = "containerWelcome";
  containerWelcome.textContent = `Welcome, ${userData.name}`;

  const logOutBtn = document.createElement("button");
  logOutBtn.className = "logOutButton";
  logOutBtn.textContent ="Logout"

  const containerInformation = document.createElement("div");
  containerInformation.className = "containerInformation";

  const divName = document.createElement("div");
  divName.className = "divName";
  divName.textContent = ` Nombre: ${userData.name}`;



  const divLastName = document.createElement("div");
  divLastName.className = "divLastName";
  divLastName.textContent = `Apellidos: ${userData.lastName}`;

  const divEmail = document.createElement("div");
  divEmail.className = "divEmail";
  divEmail.textContent = `Email: ${userData.email}`;

  const divRole = document.createElement("div");
  divRole.className = "divRole";
  divRole.textContent = `Role: ${userData.role}`;

  

  containerInformation.appendChild(divName);
  containerInformation.appendChild(divLastName);
  containerInformation.appendChild(divEmail);
  containerInformation.appendChild(divRole);

  moveAnimationEntrada(img);
  logOutButton(logOutBtn, containerPpal)
  
  

  containerWelcome.appendChild(img);
  containerWelcome.appendChild(logOutBtn);


  containerPpal.appendChild(containerWelcome);
  containerPpal.appendChild(containerInformation);
  container.appendChild(containerPpal);
}
