import { showData } from "../utils/showData.js";



export async function getData(email, pass) {
  try {
    //const urlQuery = `http://localhost:3000/query?idUser=${email}&dataSend=${pass}`;
    const url = "http://localhost:3000/api/auth/login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password: pass,
      }),
    };
    const res = await fetch(url, options);
    console.log("Respuesta del backend");
    
    if (!res.ok) throw new Error("Fallo al realizar la peticion");
    const response = await res.json();
    console.log("JSON recibido", response);
    
    showData(response)
  } catch (error) {
    console.log(error);
    
  }
}

