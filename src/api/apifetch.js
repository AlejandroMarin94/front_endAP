import { showData } from "../utils/showData.js";

export async function getUsers() {
  try {
    const url = "http://localhost:3000/api/users/";
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const res = await fetch(url, options);
    if (!res.ok) throw new Error("Fallo al recibir la petición");
    const users = await res.json();
    return users.data;
  } catch (error) {
    console.log(error);
  }
}

export async function getData(email, pass) {
  try {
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

    showData(response);
  } catch (error) {
    console.log(error);
  }
}

export async function createUser(newUser) {
  try {
    const url = "http://localhost:3000/api/auth/signup";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    };
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`Error en la petición: ${response.status}`);
    }

    const data = await response.json();
    return data; 
  } catch (error) {
    console.log("Error creando usuario", error);
  }
}
