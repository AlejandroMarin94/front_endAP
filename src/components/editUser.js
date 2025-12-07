import { editUser, validatePassword } from "../api/apifetch";

export async function editUserInterface(userDiv) {
  userDiv.classList.add("hidden");
  const mainList = document.querySelector("#userListMain");

  const formEditUser = document.createElement("form");
  formEditUser.setAttribute("id", "formEditUser");
  formEditUser.classList.remove("hidden");
  formEditUser.classList.add("formEditUser");

  const labelNameElement = document.createElement("label");
  labelNameElement.setAttribute("id", "editUserElement");
  labelNameElement.textContent = "Nombre: ";
  const inputNameElement = document.createElement("input");
  inputNameElement.setAttribute("type", "text");
  inputNameElement.setAttribute(
    "value",
    userDiv.querySelector("#infoName").textContent
  );
  inputNameElement.setAttribute("placeholder", "name");
  inputNameElement.classList.add("editUserInput");
  labelNameElement.appendChild(inputNameElement);

  const labelLastNameElement = document.createElement("label");
  labelLastNameElement.setAttribute("id", "editUserElement");
  labelLastNameElement.textContent = "Apellido: ";
  const inputLastNameElement = document.createElement("input");
  inputLastNameElement.setAttribute("type", "text");
  inputLastNameElement.setAttribute(
    "value",
    userDiv.querySelector("#infoLastName").textContent
  );
  inputLastNameElement.setAttribute("placeholder", "last name");
  inputLastNameElement.classList.add("editUserInput");
  labelLastNameElement.appendChild(inputLastNameElement);

  const labelAgeElement = document.createElement("label");
  labelAgeElement.setAttribute("id", "editUserElement");
  labelAgeElement.textContent = "Edad: ";
  const inputAgeElement = document.createElement("input");
  inputAgeElement.setAttribute("type", "number");
  inputAgeElement.setAttribute(
    "value",
    userDiv.querySelector("#infoAge").textContent
  );
  inputAgeElement.setAttribute("placeholder", "age");
  inputAgeElement.classList.add("editUserInput");
  labelAgeElement.appendChild(inputAgeElement);

  const labelEmailElement = document.createElement("label");
  labelEmailElement.setAttribute("id", "editUserElement");
  labelEmailElement.textContent = "Nuevo email: ";
  const inputEmailElement = document.createElement("input");
  inputEmailElement.setAttribute("type", "email");
  inputEmailElement.setAttribute(
    "value",
    userDiv.querySelector("#emailInfo").textContent
  );
  inputEmailElement.setAttribute("placeholder", "email");
  inputEmailElement.classList.add("editUserInput");
  labelEmailElement.appendChild(inputEmailElement);

  const labelPasswordElement = document.createElement("label");
  labelPasswordElement.setAttribute("id", "editUserElement");
  labelPasswordElement.textContent = "Contraseña nueva: ";
  const inputPasswordElement = document.createElement("input");
  inputPasswordElement.setAttribute("type", "password");
  inputPasswordElement.setAttribute("placeholder", "password");
  inputPasswordElement.classList.add("editUserInput");
  labelPasswordElement.appendChild(inputPasswordElement);

  const selectActiveUser = document.createElement("select");
  selectActiveUser.className = "selectActiveUser";

  const optionActive = document.createElement("option");
  optionActive.value = "active";
  optionActive.textContent = "Active";

  const optionInactive = document.createElement("option");
  optionInactive.value = "inactive";
  optionInactive.textContent = "Inactive";

  selectActiveUser.appendChild(optionActive);
  selectActiveUser.appendChild(optionInactive);

  let isActive = true;

  selectActiveUser.addEventListener("change", () => {
    if (selectActiveUser.value === "active"){
      isActive = true
      console.log(isActive)
    } else {
      isActive = false
      console.log(isActive)
    }
  });

  const createAsterisk = () => {
    const asterisk = document.createElement("span");
    asterisk.textContent = " *";
    asterisk.style.color = "red";
    return asterisk;
  };

  const labelCurrentEmailElement = document.createElement("label");
  labelCurrentEmailElement.setAttribute("id", "editUserElement");
  labelCurrentEmailElement.textContent = "Correo de verificación: ";
  const inputCurrentEmailElement = document.createElement("input");
  inputCurrentEmailElement.setAttribute("type", "email");
  inputCurrentEmailElement.setAttribute("value", "");
  inputCurrentEmailElement.setAttribute(
    "placeholder",
    "Introduce your email for verification"
  );
  //inputCurrentEmailElement.setAttribute("required", "true");
  inputCurrentEmailElement.classList.add("editUserInput");
  labelCurrentEmailElement.appendChild(createAsterisk());
  labelCurrentEmailElement.appendChild(inputCurrentEmailElement);
  
  

  const labelCurrentPasswordElement = document.createElement("label");
  labelCurrentPasswordElement.setAttribute("id", "editUserElement");
  labelCurrentPasswordElement.textContent = "Contraseña actual: ";
  const inputCurrentPasswordElement = document.createElement("input");
  inputCurrentPasswordElement.setAttribute("type", "password");
  inputCurrentPasswordElement.setAttribute("value", "");
  inputCurrentPasswordElement.setAttribute(
    "placeholder",
    "Introduce your password for verification"
  );
  //inputCurrentPasswordElement.setAttribute("required", "true");
  inputCurrentPasswordElement.classList.add("editUserInput");
  labelCurrentPasswordElement.appendChild(createAsterisk());
  labelCurrentPasswordElement.appendChild(inputCurrentPasswordElement);
  
  

  const buttonUpdateElement = document.createElement("button");
  buttonUpdateElement.textContent = "Update";
  buttonUpdateElement.setAttribute("type", "submit");
  buttonUpdateElement.classList.add("editUserButton");

  const buttonReturn = document.createElement("button");
  buttonReturn.textContent = "Return";
  buttonReturn.setAttribute("id", "buttonReturn");
  buttonReturn.classList.add("editUserButton");

  const messageEditUser = document.createElement("div");
  messageEditUser.setAttribute("id", "messageEditUser");
  messageEditUser.classList.add("messageEditUser");
  messageEditUser.classList.add("hidden");

  formEditUser.appendChild(labelNameElement);
  formEditUser.appendChild(labelLastNameElement);
  formEditUser.appendChild(labelAgeElement);
  formEditUser.appendChild(labelEmailElement);
  formEditUser.appendChild(labelPasswordElement);
  formEditUser.appendChild(selectActiveUser);
  formEditUser.appendChild(labelCurrentEmailElement);
  formEditUser.appendChild(labelCurrentPasswordElement);
  formEditUser.appendChild(buttonUpdateElement);
  formEditUser.appendChild(buttonReturn);

  formEditUser.appendChild(messageEditUser);
  mainList.appendChild(formEditUser);

  buttonReturn.addEventListener("click", () => {
    userDiv.classList.remove("hidden");
    formEditUser.classList.add("hidden");
  });
  
  console.log(inputCurrentEmailElement.value)
  console.log(inputCurrentPasswordElement.value)

  buttonUpdateElement.addEventListener("click", async (event) => {
    event.preventDefault();
      if (
        inputCurrentEmailElement.value ===
        userDiv.querySelector("#emailInfo").textContent
      ) {
        
        const userData = {
          name: inputNameElement.value,
          lastName: inputLastNameElement.value,
          age: inputAgeElement.value,
          email: inputEmailElement.value,
          password: inputPasswordElement.value,
          currentEmail: inputCurrentEmailElement.value,
          currentPassword: inputCurrentPasswordElement.value,
          isActive: isActive
        };
        
        console.log("activación: "+userData.isActive)
        try {
          const verificationData = {
            currentEmail: inputCurrentEmailElement.value,
            currentPassword: inputCurrentPasswordElement.value,
            isActive: isActive
          };
          console.log(verificationData.currentPassword);
          const validUser = await validatePassword(verificationData);
          if (validUser.status === "Success") {
            const editedUser = await editUser(userData);
            messageEditUser.classList.remove("hidden");
            messageEditUser.textContent = "User edited correctly";

            userDiv.querySelector("#infoName").textContent = editedUser.name;
            userDiv.querySelector("#infoLastName").textContent =
              editedUser.lastName;
            userDiv.querySelector("#infoAge").textContent = editedUser.age;
            userDiv.querySelector("#emailInfo").textContent = editedUser.email;

            userDiv.classList.remove("hidden");
            formEditUser.classList.add("hidden");
          } else {
            messageEditUser.classList.remove("hidden");
            messageEditUser.textContent = validUser.message;
          }
        } catch (error) {
          messageEditUser.textContent = "Error while updating user.";
          console.error("Error:", error);
        }
      } else {
        messageEditUser.classList.remove("hidden");
        messageEditUser.textContent = "Current email is not correct";
      }
    }
  );
}
