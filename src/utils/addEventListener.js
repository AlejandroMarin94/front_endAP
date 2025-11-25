import { getData } from "../api/apifetch.js";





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
}