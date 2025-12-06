import { viewPpalAdminPanel } from "../components/cardPpalAdminPanel";
import { viewUserRole } from "../components/cardUserRole";
import { moveanimation } from "./movieAnimation";

export function showData(data) {
  console.log("Datos recibidos", data);

  const resElement = document.querySelector("#response");
  resElement.textContent = "";
  const responseContainer = document.createElement("div");
  responseContainer.classList.add("response");
  const loginCard = document.querySelector("#login-card");
  const imgMove = document.getElementById("dinoImg");
  const appContainer = document.querySelector("#app");

  switch (data.status) {
    case "Success":
      responseContainer.classList.add("success");
      localStorage.setItem("userData", JSON.stringify(data.userData));
      //responseContainer.textContent = `Bienvenido ${data.userData.name}, eres ${data.userData.role}`;
      moveanimation(imgMove);

      setTimeout(() => {
        
         if (loginCard) {
    loginCard.remove(); 
  }

        if(data.userData.role ==="admin"){

        viewPpalAdminPanel(appContainer, imgMove)
      } else{ console.log("Hola usuario")
        viewUserRole( data.userData, appContainer, imgMove);
      }
      }, 1500);

      break;
    case "Failed":
      responseContainer.classList.add("failed");
      responseContainer.textContent = data.message;
      break;
  }
  resElement.appendChild(responseContainer);
}
