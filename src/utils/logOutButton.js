import { getData } from "../api/apifetch";
import { cardLogin } from "../components/form";

export function logOutButton(button, container){
   

        


    
    

    button.addEventListener("click",()=>{
        console.log("Estoy intentando salir");

        container.innerHTML = "";
        container.className = "";

        
        cardLogin(container)
        
     
        
        
        
    })

    
}
    