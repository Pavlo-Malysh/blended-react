// Задача 2

// Опис: Є функція, яка приймає суму(число) та тип валюти.

interface ConvertCurrency {
    amount: number;
    currency: "USD" | "EUR" | "UAH";
}

function convertCurrency({ amount, currency }: ConvertCurrency): void {
    console.log(`Converting ${amount} to ${currency}`);
}

convertCurrency({ amount: 20, currency: "EUR" });
// Завдання:

// Типізуйте параметри функції дозволивши властивості currency лише одне із значень "USD", "EUR", "UAH".
// Типізуйте повернення функції.