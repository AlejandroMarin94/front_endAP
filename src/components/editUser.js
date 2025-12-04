import { editUser } from "../api/apifetch";

export function editUserInterface(userDiv) {
  userDiv.classList.add("hidden");
  const mainList = document.querySelector("#userListMain");

  const formEditUser = document.createElement("form");
  formEditUser.setAttribute("id", "formEditUser");
  formEditUser.classList.remove("hidden");
  formEditUser.classList.add("formEditUser");

  const labelNameElement = document.createElement("label");
  const inputNameElement = document.createElement("input");
  inputNameElement.setAttribute("type", "text");
  inputNameElement.setAttribute(
    "value",
    userDiv.querySelector("#infoName").textContent
  );
  inputNameElement.setAttribute("placeholder", "name");
  labelNameElement.appendChild(inputNameElement);

  const labelLastNameElement = document.createElement("label");
  const inputLastNameElement = document.createElement("input");
  inputLastNameElement.setAttribute("type", "text");
  inputLastNameElement.setAttribute(
    "value",
    userDiv.querySelector("#infoLastName").textContent
  );
  inputLastNameElement.setAttribute("placeholder", "last name");
  labelLastNameElement.appendChild(inputLastNameElement);

  const labelAgeElement = document.createElement("label");
  const inputAgeElement = document.createElement("input");
  inputAgeElement.setAttribute("type", "number");
  inputAgeElement.setAttribute(
    "value",
    userDiv.querySelector("#infoAge").textContent
  );
  inputAgeElement.setAttribute("placeholder", "age");
  labelAgeElement.appendChild(inputAgeElement);

  const labelEmailElement = document.createElement("label");
  const inputEmailElement = document.createElement("input");
  inputEmailElement.setAttribute("type", "email");
  inputEmailElement.setAttribute(
    "value",
    userDiv.querySelector("#emailInfo").textContent
  );
  inputEmailElement.setAttribute("placeholder", "email");
  labelEmailElement.appendChild(inputEmailElement);

  const labelPasswordElement = document.createElement("label");
  const inputPasswordElement = document.createElement("input");
  inputPasswordElement.setAttribute("type", "password");
  inputPasswordElement.setAttribute("value", "");
  inputPasswordElement.setAttribute("placeholder", "password");
  labelPasswordElement.appendChild(inputPasswordElement);

  const labelCurrentEmailElement = document.createElement("label");
  const inputCurrentEmailElement = document.createElement("input");
  inputCurrentEmailElement.setAttribute("type", "email");
  inputCurrentEmailElement.setAttribute("value", "");
  inputCurrentEmailElement.setAttribute(
    "placeholder",
    "Introduce your old email for verification"
  );
  labelCurrentEmailElement.appendChild(inputCurrentEmailElement);

  const buttonUpdateElement = document.createElement("button");
  buttonUpdateElement.textContent = "Update";
  buttonUpdateElement.setAttribute("type", "submit");

  const buttonReturn = document.createElement("button");
  buttonReturn.textContent = "Return";
  buttonReturn.setAttribute("id", "buttonReturn")

  const messageEditUser = document.createElement("div");
  messageEditUser.setAttribute("id", "messageEditUser");

  formEditUser.appendChild(labelNameElement);
  formEditUser.appendChild(labelLastNameElement);
  formEditUser.appendChild(labelAgeElement);
  formEditUser.appendChild(labelEmailElement);
  formEditUser.appendChild(labelPasswordElement);
  formEditUser.appendChild(labelCurrentEmailElement)
  formEditUser.appendChild(buttonUpdateElement);
  formEditUser.appendChild(buttonReturn)

  formEditUser.appendChild(messageEditUser);
  mainList.appendChild(formEditUser);

  buttonReturn.addEventListener("click", () => {
    userDiv.classList.remove("hidden");
    formEditUser.classList.add("hidden");
  });

  formEditUser.addEventListener("submit", (event) => {
    event.preventDefault();
    if (
      inputCurrentEmailElement.value === "" &&
      inputNameElement.value === "" &&
      inputLastNameElement.value === "" &&
      inputAgeElement.value === "" &&
      inputPasswordElement.value === ""
    ) {
      messageEditUser.textContent ="One of the fields is empty";
    } else {
        if (inputCurrentEmailElement.value ===
        userDiv.querySelector("#emailInfo").textContent){
      const userData = {
        name: inputNameElement.value,
        lastName: inputLastNameElement.value,
        age: inputAgeElement.value,
        email: inputEmailElement.value,
        password: inputPasswordElement.value,
        currentEmail: inputCurrentEmailElement.value,
      };
      console.log(userData)
      editUser(userData);
      messageEditUser.textContent="User edited correctly";
      userDiv.classList.remove("hidden");
      formEditUser.classList.add("hidden");
        } else {
            messageEditUser.textContent="Current email is not correct";
        }}

    console.log("Updated User");
  });
}
