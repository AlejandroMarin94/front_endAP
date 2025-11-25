export async function getUsers(){
 try { const url = "http://localhost:3000/users"
  const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };     
      const res = await fetch(url, options) 
      if (!res.ok) throw new Error ("Fallo al recibir la petición")
      if (!res) throw new Error ("Petición sin terminar")
      const users = await res.json();
      if (Array.isArray(users)){
        console.log("es un array")
        return users;
      } else {
        console.log("no es array")
      }
} catch (error) {
  console.log(error)
}}


/*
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
}*/
