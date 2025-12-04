import { seeDetails } from "../utils/seeDetails";

export function createUserList(users) {
  const userMain = document.createElement("div"); //Este div contiene los títulos y la información en grid
  userMain.className = "userListMain";
  userMain.setAttribute("id", "userListMain");

  //Referencia generales
  const nombres = document.createElement("p"); //Nombre
  nombres.textContent = "Nombre completo";
  nombres.className = "referenceElement";
  const edad = document.createElement("p"); //Edad
  edad.textContent = "Edad";
  edad.className = "referenceElement";
  const emails = document.createElement("p"); //correo
  emails.textContent = "Correo Electrónico";
  emails.className = "referenceElement";

  const mainInfoDiv = document.createElement("div"); //Div que contiene elementos previos
  mainInfoDiv.classList.add("userListDivReference");
  mainInfoDiv.setAttribute("id", "userListDiv");

  mainInfoDiv.appendChild(nombres);
  mainInfoDiv.appendChild(edad);
  mainInfoDiv.appendChild(emails);
  userMain.appendChild(mainInfoDiv);

  let counter = 0;
  //Esto recorre todos los usuarios y los añade a un grid
  users.forEach((u) => {
    const nombreInfo = document.createElement("p"); //Nombres
    nombreInfo.setAttribute("id", "infoName")
    nombreInfo.textContent = u.name;
   
    const lastNameInfo = document.createElement("p"); //Nombres
    lastNameInfo.textContent = u.lastName;
    lastNameInfo.setAttribute("id", "infoLastName")

    const fullNameInfo = document.createElement("p")
    fullNameInfo.classList.add("listElement");
    fullNameInfo.classList.add("fullName");
    fullNameInfo.appendChild(nombreInfo)
    fullNameInfo.appendChild(lastNameInfo)

    const edadInfo = document.createElement("p"); //Edades
    edadInfo.textContent = u.age;
    edadInfo.className = "listElement";
    edadInfo.setAttribute("id", "infoAge")

    const emailInfo = document.createElement("p"); //Correos
    emailInfo.textContent = u.email;
    emailInfo.className = "listElement";
    emailInfo.setAttribute("id", "emailInfo")
    const detailsButton = document.createElement("button")
    detailsButton.classList.add("button")
    detailsButton.setAttribute("id", "seeDetailsButton");
    
    const glassImg = document.createElement("img")
    glassImg.setAttribute("src", "/editUser.png")
    glassImg.setAttribute("id", "seeDetailsButtonImg");
    glassImg.classList.add("img")

    detailsButton.appendChild(glassImg)

    const infoDiv = document.createElement("div"); //Div que los contienen
    infoDiv.classList.add("userListDiv");
    infoDiv.setAttribute("id", "userListDiv");


    if (counter === 0) {
      infoDiv.classList.add("userListDiv1");
      seeDetails(infoDiv, counter); //Esta función hace que los divs tengan un addEventListener que alterne entre mostrar todo y detallado
      counter++;
    } else if (counter === 1) {
      infoDiv.classList.add("userListDiv2");
      seeDetails(infoDiv, counter); //Lo mismo que antes
      counter=0;
    } /*else if (counter === 2) {
      infoDiv.classList.add("userListDiv3");
      seeDetails(infoDiv, counter); //Lo mismo que antes
      counter = 0;
    }*/

    infoDiv.appendChild(fullNameInfo);
    infoDiv.appendChild(edadInfo);
    infoDiv.appendChild(emailInfo);
    infoDiv.appendChild(detailsButton)
    userMain.appendChild(infoDiv);
    
   
    
  });

  return userMain; //se devuelve el elemento con todo dentro
}
