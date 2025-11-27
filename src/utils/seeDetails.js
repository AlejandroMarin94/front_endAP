export function seeDetails(userDiv, counter) {
  userDiv.addEventListener("click", () => {
    const unimportantDivs = document.querySelectorAll("#userListDiv");

  console.log(counter)
    if (userDiv.classList.contains("userListDiv")) {
      console.log("List");
      unimportantDivs.forEach((div) => {
        div.classList.add("hidden");
      });
      userDiv.className = "detailInfo";
    } else if (userDiv.classList.contains("detailInfo")) {
      console.log("info");
      userDiv.classList.remove("detailInfo")
      userDiv.classList.add("userListDiv")
      if (counter === 0) {
      userDiv.classList.add("userListDiv1")
      } else if (counter === 1) {
      userDiv.classList.add("userListDiv2")
      } else if (counter === 2) {
      userDiv.classList.add("userListDiv3")
      }
      unimportantDivs.forEach((div) => {
        div.classList.remove("hidden");
      });
    }
  });
}
