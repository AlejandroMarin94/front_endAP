export function seeDetails(userDiv) {
  userDiv.addEventListener("click", () => {
    const userList = document.querySelector("#userListDivMain");
    const userMain = document.querySelector("#userListMain");
    const unimportantDivs = document.querySelectorAll("#userListDiv");
    if (userDiv.className === "userListDiv") {
      console.log("List");
      unimportantDivs.forEach((div) => {
        div.classList.add("hidden");
      });
      userDiv.className = "detailInfo";
      userList.appendChild(userDiv);
    } else if (userDiv.className === "detailInfo") {
      console.log("info");
      userDiv.className = "userListDiv";
      userDiv.setAttribute("id", "userListDiv")
      unimportantDivs.forEach((div) => {
        div.classList.remove("hidden");
      });
      userList.removeChild(userDiv);
      //Esto funciona pero recoloca los usuarios al final de la lista
      userMain.appendChild(userDiv);
    }
  });
}
