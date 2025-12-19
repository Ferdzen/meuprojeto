import type { User } from "../model/User";

const save = async (user?: User) => {

    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/user`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
             "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(user),
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            response.json()
        }
        );
}

const login = async (email: string, password: string) => {
    return await fetch(`http://localhost:9995/api/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: email,
            password: password
        }),
    })
        .then((response) => response.json());
}

const listar = async () => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/user`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    }).then(response => response.json())
        .then(data => {
            return data
        })
        .catch(error => console.error('Error:', error));
}

const buscarPorId = async (id: number) => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/user/${id}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    }).then(response => response.json())
        .then(data => {
            return data
        })
        .catch(error => console.error('Error:', error));
}

const register = async (user?: User) => {
  const response = await fetch("http://localhost:9995/api/login/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.text();
};



const userService = {
    save,
    register,
    listar,
    login,
    buscarPorId
}

export default userService;