// Завдання:

// Оголосіть інтерфейс User для користувача(перевірте, які властивості користувача містяться у відповіді бекенда).
// Типізуйте функцію fetchUsers.


import axios from "axios";
import type { User } from "./task-17";

const fetchUsers = async (): Promise<User[]> => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    return response.data;
};

const getUsers = async () => {
    const users = await fetchUsers();
    console.log(users);
};

getUsers();
