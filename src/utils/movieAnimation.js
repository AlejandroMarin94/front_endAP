
export function moveanimation(imgMove, button) {

  
  button.addEventListener("click", (e) => {
    //e.preventDefault();

    imgMove.classList.add("desplazar")
/*
    setTimeout(() => {
      imgMove.classList.remove("desplazar");
    }, 1000);*/
  });
};


export function moveAnimationEntrada(imgMove) {

  const divAnimaticon = document.querySelector("#app")
  
    const animDiv = document.createElement("div")
    animDiv.classList.add("animacion-entrada")

    imgMove.classList.add("entrar")

    animDiv.appendChild(imgMove)
    divAnimaticon.appendChild(animDiv)

    /*setTimeout(() => {
      imgMove.classList.remove("desplazar");
    }, 1000);*/
  
};