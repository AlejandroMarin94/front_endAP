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
    } else if (userDiv.className === "detailInfo") {
      console.log("info");
      userDiv.className = "userListDiv";
      userDiv.setAttribute("id", "userListDiv")
      unimportantDivs.forEach((div) => {
        div.classList.remove("hidden");
      });
    }
  });
}
