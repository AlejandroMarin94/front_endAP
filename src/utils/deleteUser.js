import { deleteSingleUser } from "../api/apifetch"

export function deleteUser(userDiv) {

    userDiv.classList.add("hidden")

    const eliminateMessageDiv = document.createElement("div")
    const mainList = document.querySelector("#userListMain")
    
    const confirmDelete = document.createElement("div")
    confirmDelete.setAttribute("id", "confirmDelete")
    confirmDelete.classList.add("confirmDelete")

    const eliminationWarning = document.createElement("div")
    eliminationWarning.classList.add("eliminationWarning")

    const eliminationText = document.createElement("p")
    eliminationText.classList.add("eliminationText");
    eliminationText.textContent = "Are you sure you want to delete this user?"

    const confirmButton = document.createElement("button")
    confirmButton.setAttribute("id", "yesConfirm")
    confirmButton.textContent= "yes, delete"
    
    const notConfirmButton = document.createElement("button")
    notConfirmButton.setAttribute("id", "noConfirm");
    notConfirmButton.textContent = "no, cancel deletion"

    eliminationWarning.appendChild(eliminationText)
    eliminationWarning.appendChild(confirmButton)
    eliminationWarning.appendChild(notConfirmButton)

    confirmDelete.appendChild(eliminationWarning);

    eliminateMessageDiv.appendChild(confirmDelete)
    mainList.appendChild(eliminateMessageDiv)

    confirmButton.addEventListener("click", () => {
        const email = userDiv.querySelector("#emailInfo").textContent
        console.log(email)
        deleteSingleUser(email)
        confirmDelete.classList.add("hidden")
        mainList.removeChild(userDiv)
        const divs = document.querySelectorAll("#userListDiv")
        divs.forEach((div)=> {div.classList.remove("hidden")})
        
        
    });

    notConfirmButton.addEventListener("click", ()=> {
        confirmDelete.classList.add("hidden")
        userDiv.classList.remove("hidden")
    });
}
