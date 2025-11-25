import { seeDetails } from "../utils/seeDetails";

export function createUserList(users){

const userMain = document.createElement("div")
userMain.className="userListMain"
userMain.setAttribute("id", "userListMain")

//Debe haber una mejor manera de implementar esto
const nombres = document.createElement("p")
nombres.textContent = "Nombre"
nombres.className="Nombre"
const edad = document.createElement("p")
edad.textContent = "Edad"
edad.className = "Edad"
const emails = document.createElement("p")
emails.textContent = "Correos Electrónico"
emails.className = "CorreosElectronico"
const contraseñas = document.createElement("p")
contraseñas.textContent = "Contraseña"
contraseñas.className = "Contraseña"

const mainInfoDiv = document.createElement("div")
mainInfoDiv.className="userListDiv"
mainInfoDiv.setAttribute("id", "userListDiv")

mainInfoDiv.appendChild(nombres)
mainInfoDiv.appendChild(edad)
mainInfoDiv.appendChild(emails)
mainInfoDiv.appendChild(contraseñas)
userMain.appendChild(mainInfoDiv)
//
users.forEach
//Esto recorre todos los usuarios y los añade a un grid
users.forEach(u => {
  const nombreInfo = document.createElement("p")
  nombreInfo.textContent=u.name
  const edadInfo = document.createElement("p")
  edadInfo.textContent=u.age
  const emailInfo = document.createElement("p")
  emailInfo.textContent=u.email
  const passwordInfo = document.createElement("p")
  passwordInfo.textContent=u.pass
  const infoDiv = document.createElement("div")
  infoDiv.className="userListDiv"
  infoDiv.setAttribute("id", "userListDiv")

  infoDiv.appendChild(nombreInfo)
  infoDiv.appendChild(edadInfo)
  infoDiv.appendChild(emailInfo)
  infoDiv.appendChild(passwordInfo)

  userMain.appendChild(infoDiv)

  seeDetails(infoDiv)

  })

  return userMain;
};