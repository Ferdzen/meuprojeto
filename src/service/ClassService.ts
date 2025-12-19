const listar = async () => {
    const token = localStorage.getItem('token');
    return await fetch(`http://localhost:9995/api/class`, {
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

const classService = {
    listar,
}

export default classService;