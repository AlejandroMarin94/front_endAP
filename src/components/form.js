import { loginInputs } from "../utils/addEventListener";
import { moveanimation } from "../utils/movieAnimation";
import { showData } from "../utils/showData";

export function cardLogin(container) {
  container.innerHTML =""


  const cardLogin = document.createElement("div");
  cardLogin.setAttribute("id", "login-card");
  cardLogin.className = "login-card visible";

  const divImg = document.createElement("div");
  divImg.className = "divImg";

  const img = document.createElement("img");
  img.setAttribute("id", "dinoImg");
  img.setAttribute("src", "/dinosaurio_google.png");
  img.setAttribute("alt", "Dinosaurio en movimiento");
  img.className = "login-image";

  divImg.appendChild(img);

  const form = document.createElement("form");
  form.setAttribute("id", "loginForm");

 

  const userLabel = document.createElement("label");
  const userInput = document.createElement("input");
  userInput.placeholder = "Usuario";

  userInput.setAttribute("type", "text");
  userInput.setAttribute("id", "username");
  userInput.setAttribute("name", "username");
  userInput.setAttribute("required", true);

  const passLabel = document.createElement("label");
  const passInput = document.createElement("input");
  passInput.placeholder = "Contraseña";

  passInput.setAttribute("type", "password");
  passInput.setAttribute("id", "password");
  passInput.setAttribute("name", "password");
  passInput.setAttribute("required", true);

  const submitButton = document.createElement("button");
  submitButton.setAttribute("type", "submit");
  submitButton.textContent = "Login";

  const divResponse = document.createElement("div");
  divResponse.setAttribute("id", "response");

  form.appendChild(divImg);
  form.appendChild(userLabel);
  form.appendChild(userInput);
  form.appendChild(passLabel);
  form.appendChild(passInput);
  form.appendChild(submitButton);

  loginInputs(form);

  cardLogin.appendChild(form);


  container.replaceChildren(cardLogin, divResponse)
  

  
}
