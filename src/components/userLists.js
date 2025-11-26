import { seeDetails } from "../utils/seeDetails";

export function createUserList(users){

const userMain = document.createElement("div") //Este div contiene los títulos y la información en grid
userMain.className="userListMain"
userMain.setAttribute("id", "userListMain")

//Referencia generales
const nombres = document.createElement("p") //Nombre
nombres.textContent = "Nombre"
nombres.className="referenceElement"
const edad = document.createElement("p") //Edad
edad.textContent = "Edad"
edad.className = "referenceElement"
const emails = document.createElement("p") //correo
emails.textContent = "Corre Electrónico"
emails.className = "referenceElement"

const mainInfoDiv = document.createElement("div") //Div que contiene elementos previos
mainInfoDiv.className="userListDiv"
mainInfoDiv.setAttribute("id", "userListDiv")

mainInfoDiv.appendChild(nombres)
mainInfoDiv.appendChild(edad)
mainInfoDiv.appendChild(emails)
userMain.appendChild(mainInfoDiv)

console.log(mainInfoDiv)
console.log(users)
//Esto recorre todos los usuarios y los añade a un grid
users.forEach(u => {
  const nombreInfo = document.createElement("p") //Nombres
  nombreInfo.textContent=u.name
  nombreInfo.className="listElement"
  const edadInfo = document.createElement("p") //Edades
  edadInfo.textContent=u.age
  edadInfo.className="listElement"
  const emailInfo = document.createElement("p") //Correos
  emailInfo.textContent=u.email
  emailInfo.className="listElement"
  const infoDiv = document.createElement("div") //Div que los contienen
  infoDiv.className="userListDiv"
  infoDiv.setAttribute("id", "userListDiv")

  infoDiv.appendChild(nombreInfo)
  infoDiv.appendChild(edadInfo)
  infoDiv.appendChild(emailInfo)

  userMain.appendChild(infoDiv)

  seeDetails(infoDiv) //Esta función hace que los divs tengan un addEventListener que alterne entre mostrar todo y detallado

  })

  return userMain; //se devuelve el elemento con todo dentro
};