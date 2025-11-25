export function seeDetails(userDiv){

  userDiv.addEventListener("click", ()=>{
      const userList = document.querySelector("#userListDivMain")
      const userMain = document.querySelector("#userListSecond")
      if (userDiv.className === "userListDiv"){
          userDiv.className="detailInfo"
          userMain.className="hidden"
          userList.appendChild(userDiv)
      } else if (userDiv.className === "detailInfo"){
          userDiv.className="userListDiv"
          userMain.className="userListMain"
          userList.removeChild(userDiv)
          //Esto funciona pero recoloca los usuarios al final de la lista
          userMain.appendChild(userDiv)
      }
})
}