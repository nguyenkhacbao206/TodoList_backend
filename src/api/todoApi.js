const BASE_URL = 'http://localhost:8000/api/todos'

export const getTodo = async () => {
    const res = await fetch(BASE_URL);
    return res.json();
};

export const addTodo = async (todo) => {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todo)
    });
    return res.json();
};
export const updateTodos = async (todo,id) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers : {"Content-Type": "application/json" },
        body: JSON.stringify(todo)
    });
    return res.json()
}
export const deleteTodos = async (id) => {
    await fetch(`${BASE_URL}/${id}`, {
        method:"DELETE",
    })
}