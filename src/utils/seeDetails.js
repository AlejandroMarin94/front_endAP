//El mayor problema actual es que afecta a todo el div en todo momento
export function seeDetails(userDiv){

    userDiv.addEventListener("click", ()=>{
        const main = document.querySelector("#main")
        const userMain = document.querySelector("#userMain")
        if (userDiv.className === "mainInfo"){
            userDiv.className="detailInfo"
            userMain.className="hidden"
            main.appendChild(userDiv)
        } else if (userDiv.className === "detailInfo"){
            userDiv.className="mainInfo"
            userMain.className="userMain"
            main.removeChild(userDiv)
            //Esto funciona pero recoloca los usuarios al final de la lista
            userMain.appendChild(userDiv)
        }
})
}