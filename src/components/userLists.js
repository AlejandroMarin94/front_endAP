import { seeDetails } from "../utils/seeDetails";

export function createUserList(users){

const userMain = document.createElement("div")
userMain.className="userListMain"
userMain.setAttribute("id", "userListMain")

//Debe haber una mejor manera de implementar esto
const nombres = document.createElement("p")
nombres.textContent = "Nombre"
nombres.className="referenceElement"
const edad = document.createElement("p")
edad.textContent = "Edad"
edad.className = "referenceElement"
const emails = document.createElement("p")
emails.textContent = "Correos Electrónico"
emails.className = "referenceElement"

const mainInfoDiv = document.createElement("div")
mainInfoDiv.className="userListDiv"
mainInfoDiv.setAttribute("id", "userListDiv")

mainInfoDiv.appendChild(nombres)
mainInfoDiv.appendChild(edad)
mainInfoDiv.appendChild(emails)
userMain.appendChild(mainInfoDiv)
//
users.forEach
//Esto recorre todos los usuarios y los añade a un grid
users.forEach(u => {
  const nombreInfo = document.createElement("p")
  nombreInfo.textContent=u.name
  nombreInfo.className="listElement"
  const edadInfo = document.createElement("p")
  edadInfo.textContent=u.age
  edadInfo.className="listElement"
  const emailInfo = document.createElement("p")
  emailInfo.textContent=u.email
  emailInfo.className="listElement"
  const infoDiv = document.createElement("div")
  infoDiv.className="userListDiv"
  infoDiv.setAttribute("id", "userListDiv")

  infoDiv.appendChild(nombreInfo)
  infoDiv.appendChild(edadInfo)
  infoDiv.appendChild(emailInfo)

  userMain.appendChild(infoDiv)

  seeDetails(infoDiv)

  })

  return userMain;
};