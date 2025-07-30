
interface User {
    name: string;
    age: number;
}

const users: User[] = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Jacob", age: 24 },
];

console.log(users);


// Завдання:

// Створіть інтерфейс users, який описує структуру об’єкта з іменем і віком.
// Типізуйте змінну users.
// Додайте ще одного користувача до масиву, дотримуючись структури.
//     Переконайтеся, що TypeScript не дозволяє додати об’єкт без обов’язкових полів(name, age).

