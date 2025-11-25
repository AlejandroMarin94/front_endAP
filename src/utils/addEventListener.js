import { getData } from "./apifetch.js";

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
/*
export function loginInputs(formulario){
  formulario.addEventListener("submit",(e)=>{
    e.preventDefault();
    console.log("Formulario enviado");
    

    const emailInput = document.querySelector("#username");
    const passInput = document.querySelector("#password");

     const email = emailInput.value;
     const pass =passInput.value;


     // NOS LLEVA A LA PETICION FETCH DONDE VAMOS A PEDIR EMAIL Y PASS
     getData(email, pass);

  })
}*/