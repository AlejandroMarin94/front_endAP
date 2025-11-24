
export function moveanimation(imgMove, button) {

  
  button.addEventListener("click", (e) => {
    //e.preventDefault();

    imgMove.classList.add("desplazar")

    setTimeout(() => {
      imgMove.classList.remove("desplazar");
    }, 1000);
  });
};