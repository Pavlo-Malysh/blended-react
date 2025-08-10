// Функція fetchPosts повинна отримати список постів з API за допомогою бібліотеки axios.

//     Завдання:

// Оголосіть інтерфейс Post для поста(перевірте, які властивості користувача містяться у відповіді бекенда).
// Типізуйте функцію fetchPosts, вказавши, що вона повертає проміс, який містить масив об'єктів типу Post.
// Оголосіть функцію logThreePosts, яка виведе в консоль дані перших 3 постів, виводячи їхні title та body.



import axios from "axios";

interface Post {
    body: string;
    id: number;
    title: string;
}

const fetchPosts = async (): Promise<Post[]> => {
    const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
    console.log(response.data);


    return response.data;
};


const logThreePosts = async () => {
    const data = await fetchPosts();

    const newData: Post[] = []
    if (data) {

        data.map(({ body, title, id }: Post) => {
            if (id < 4) {
                newData.push({ body, title, id })
            }
        }
        )
        console.log(newData);


    }

}

logThreePosts()