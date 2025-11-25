import { moveAnimationEntrada } from "./movieAnimation";

export function showData(data) {
  const resElement = document.querySelector("#response");
  resElement.textContent = "";
  const responseContainer = document.createElement("div");
  responseContainer.classList.add("response");
  const loginCard = document.querySelector("#login-card");
  const imgMove = document.getElementById("dinoImg");

  switch (data.status) {
    case "Success":
      responseContainer.classList.add("success");
      localStorage.setItem("userData", JSON.stringify(data.userData));
      responseContainer.textContent = `Bienvenido ${data.userData.name}, eres ${data.userData.role}`;

      setTimeout(() => {
        loginCard.classList.remove("visible");
        loginCard.classList.add("hidden");
        responseContainer.textContent = ""

        moveAnimationEntrada(imgMove);
      }, 1500);

      break;
    case "Failed":
      responseContainer.classList.add("failed");
      responseContainer.textContent = data.message;
      break;
  }
  resElement.appendChild(responseContainer);
}
