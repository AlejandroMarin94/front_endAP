import { submitCreateUser } from "../utils/addEventListener";

export function newUser(container) {
  const formNewUser = document.createElement("form");
  formNewUser.id = "formNewUser";
  formNewUser.className ="form-grid";

  const labelNameElement = document.createElement("label");
  //labelNameElement.textContent = "Nombre";
  


  const inputNameElement = document.createElement("input");
  inputNameElement.type = "text";
  inputNameElement.value = "";
  inputNameElement.placeholder = "Nombre";
  labelNameElement.appendChild(inputNameElement);

  const labelLastNameElement = document.createElement("label");
  //labelLastNameElement.textContent = "Apellido";
  


  const inputLastNameElement = document.createElement("input");
  inputLastNameElement.type = "text";
  inputLastNameElement.value = "";
  inputLastNameElement.placeholder = "Apellido";
  labelLastNameElement.appendChild(inputLastNameElement);

  const labelAgeElement = document.createElement("label");
//labelAgeElement.textContent = "Edad";
  


const inputAgeElement = document.createElement("input");
inputAgeElement.type = "number";
inputAgeElement.placeholder = "Edad";
labelAgeElement.appendChild(inputAgeElement);
formNewUser.appendChild(labelAgeElement);

  const labelEmailElement = document.createElement("label");
  //labelEmailElement.textContent = "Email";
  


  const inputEmailElement = document.createElement("input");
  inputEmailElement.type = "email";
  inputEmailElement.value = "";
  inputEmailElement.placeholder = "Correo electrónico";
  labelEmailElement.appendChild(inputEmailElement);

  const labelPasswordElement = document.createElement("label");
  //labelPasswordElement.textContent = "Contraseña";
  


  const inputPasswordElement = document.createElement("input");
  inputPasswordElement.type = "password";
  inputPasswordElement.value = "";
  inputPasswordElement.placeholder = "Contraseña";
  labelPasswordElement.appendChild(inputPasswordElement);

  const buttonOkElement = document.createElement("button");
  buttonOkElement.textContent = "Crear";
  buttonOkElement.type = "submit";

  const messageCreationUser = document.createElement("div")
  messageCreationUser.id = "messageCreateUser"

  formNewUser.appendChild(labelNameElement);
  formNewUser.appendChild(labelLastNameElement);
  formNewUser.appendChild(labelAgeElement);

  
  formNewUser.appendChild(labelEmailElement);
  formNewUser.appendChild(labelPasswordElement);
  formNewUser.appendChild(buttonOkElement)

  submitCreateUser(formNewUser, {
    inputNameElement,
    inputLastNameElement,
    inputAgeElement,
    inputEmailElement,
    inputPasswordElement,
  });

  container.appendChild(formNewUser);
  container.appendChild(messageCreationUser)
  
}
