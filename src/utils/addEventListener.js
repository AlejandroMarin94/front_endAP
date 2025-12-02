import { createUser, getData } from "../api/apifetch.js";
import { newUser } from "../components/newUser.js";

export function loginInputs(formulario) {
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Formulario enviado");

    const emailInput = document.querySelector("#username");
    const passInput = document.querySelector("#password");

    const email = emailInput.value;
    const pass = passInput.value;

    // NOS LLEVA A LA PETICION FETCH DONDE VAMOS A PEDIR EMAIL Y PASS
    getData(email, pass);
  });
}

export function buttonNewUser(button, container) {
  button.addEventListener("click", () => {
    const mainContainer = document.querySelector("#mainContainer");
    const formNewUser = document.querySelector("#formNewUser");
    const divButton = document.querySelector("#divButton");

    mainContainer.classList.add("hidden");
    if (!formNewUser) {
      newUser(container);
    }
  });
}

export function submitCreateUser(formNewUser, inputs) {
  const {
    inputNameElement,
    inputLastNameElement,
    inputEmailElement,
    inputPasswordElement,
    inputAgeElement,
  } = inputs;
  formNewUser.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newUser = {
      name: inputNameElement.value,
      lastName: inputLastNameElement.value,
      age: inputAgeElement.value,
      email: inputEmailElement.value,
      password: inputPasswordElement.value,
    };

    try {
      const result = await createUser(newUser);

      const exitoCreateUser = document.querySelector("#messageCreateUser");

      if (result.status === "Success")
        exitoCreateUser.textContent = result.message;
      else if (result.status ==="Failed")
        exitoCreateUser.textContent = result.message;
      console.log("Usuario creado:", result);
    } catch (error) {
      console.error("Error al crear usuario:", error);
    }
  });
}
