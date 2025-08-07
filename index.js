// Задача 1: Перевірка об'єкта з властивістю name
function checkObjectHasName(param) {
    if (typeof param === "object" &&
        param !== null &&
        "name" in param) {
        console.log("\u0417\u043D\u0430\u0447\u0435\u043D\u043D\u044F name: ".concat(param.name));
    }
    else {
        console.log("Параметр не має властивості name");
    }
}
// Задача 2: Перевірка масиву чисел та підрахунок суми
function checkArrayOfNumbers(param) {
    if (Array.isArray(param) &&
        param.every(function (item) { return typeof item === "number"; })) {
        var sum = param.reduce(function (acc, val) { return acc + val; }, 0);
        console.log("\u0421\u0443\u043C\u0430 \u0447\u0438\u0441\u0435\u043B: ".concat(sum));
    }
    else {
        console.log("Параметр не є масивом чисел");
    }
}
// Приклади виклику:
checkObjectHasName({ name: "Олег", age: 25 });
checkObjectHasName({ age: 25 });
checkObjectHasName("text");
checkArrayOfNumbers([1, 2, 3, 4]);
checkArrayOfNumbers([1, "2", 3]);
checkArrayOfNumbers("not array");
