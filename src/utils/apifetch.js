import { createUserList } from "../components/userLists.js";
import { showData } from "./showData.js";

export async function getUsers(){
 try { const url = "http://localhost:3000/users"
  const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
      name,
      age,
      email,
      pass,
      role
      })
    };     
      const res = await fetch(url, options) 
      if (!res.ok) throw new Error ("Fallo al recibir la petición")
      const usuarios = await res.json();
      const userList = createUserList(usuarios)
      return userList
} catch {
  console.log(error)
}

}

export async function getData(email, pass) {
  try {
    const urlQuery = `http://localhost:3000/query?idUser=${email}&dataSend=${pass}`;
    const url = "http://localhost:3000/login";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        pass,
      }),
    };
    const res = await fetch(url, options);
    console.log("Respuesta del backend");
    
    if (!res.ok) throw new Error("Fallo al realizar la peticion");
    const response = await res.json();
    showData(response)
  } catch (error) {
    console.log(error);
    
  }
}
