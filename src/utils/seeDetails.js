import { deleteUser } from "./deleteUser";

export function seeDetails(userDiv, counter) {
  userDiv.addEventListener("click", (event) => {
    if (event.target.id === "seeDetailsButton" || event.target.id === "seeDetailsButtonImg") {
      const unimportantDivs = document.querySelectorAll("#userListDiv");
      const buttonImg = userDiv.querySelector("#seeDetailsButtonImg")
      console.log(buttonImg)
      

      if (userDiv.classList.contains("userListDiv")) {
        console.log("List");
        unimportantDivs.forEach((div) => {
          div.classList.add("hidden");
        });
        
        userDiv.className = "detailInfo";
        
        buttonImg.setAttribute("src", "/goBack.png")
        console.log(buttonImg + "Go back")

        const profilePicture = document.createElement("img")
        profilePicture.classList.add("img")
        profilePicture.classList.add("profilePicture")
        profilePicture.setAttribute("src", "/genericPFP.png")
        profilePicture.setAttribute("id", "PFP")

        const eliminateUser = document.createElement("button");
        eliminateUser.setAttribute("id", "eliminateUser");
        eliminateUser.classList.add("button");
        const eliminateUserImg = document.createElement("img");
        eliminateUserImg.setAttribute("src", "/cruz eliminar roja.png");
        eliminateUserImg.classList.add("img");
        eliminateUser.appendChild(eliminateUserImg);

        //no creo que este sea un buen lugar para este addEventListener
        eliminateUser.addEventListener("click", () => {
          deleteUser(userDiv);
        });

        userDiv.appendChild(profilePicture)
        userDiv.appendChild(eliminateUser);

      } else if (userDiv.classList.contains("detailInfo")) {
        console.log("info");
        userDiv.classList.remove("detailInfo");
        userDiv.classList.add("userListDiv");
        const profilePicture = document.querySelector("#PFP")
        userDiv.removeChild(profilePicture)
        
        buttonImg.setAttribute("src", "/editUser.png")
        console.log(buttonImg + "edit User")

        const eliminateUser = document.querySelector("#eliminateUser");
        userDiv.removeChild(eliminateUser);

        if (counter === 0) {
          userDiv.classList.add("userListDiv1");
        } else if (counter === 1) {
          userDiv.classList.add("userListDiv2");
        } /*else if (counter === 2) {
          userDiv.classList.add("userListDiv3");
        }*/
        unimportantDivs.forEach((div) => {
          div.classList.remove("hidden");
        });
      }
    }
  });
}
