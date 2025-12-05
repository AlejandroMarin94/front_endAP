import { moveAnimationEntrada } from "../utils/movieAnimation";

export function viewUserRole(userData, container, imgMove) {
  const containerPpal = document.createElement("div");
  containerPpal.className = "containerUserRole";

  const containerWelcome = document.createElement("div");
  containerWelcome.className = "containerWelcome";
  containerWelcome.textContent = `Welcome, ${userData.name}`;

  const containerInformation = document.createElement("div");
  containerInformation.className = "containerInformation";

  const divName = document.createElement("div");
  divName.className = "divName";
  divName.textContent = `${userData.name}`;

  const divLastName = document.createElement("div");
  divLastName.className = "divLastName";
  divLastName.textContent = `${userData.lastName}`;

  const divEmail = document.createElement("div");
  divEmail.className = "divEmail";
  divEmail.textContent = `${userData.email}`;

  const divRole = document.createElement("div");
  divRole.className = "divRole";
  divRole.textContent = `${userData.role}`;

  containerInformation.appendChild(divName);
  containerInformation.appendChild(divLastName);
  containerInformation.appendChild(divEmail);
  containerInformation.appendChild(divRole);

  moveAnimationEntrada(imgMove);

  containerWelcome.appendChild(imgMove);
  containerPpal.appendChild(containerWelcome);
  containerPpal.appendChild(containerInformation);
  container.appendChild(containerPpal);
}
