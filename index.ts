// Задача 1: Перевірка об'єкта з властивістю name
function checkObjectHasName(param: any): void {
  if (
    typeof param === "object" &&
    param !== null &&
    "name" in param
  ) {
    console.log(`Значення name: ${param.name}`);
  } else {
    console.log("Параметр не має властивості name");
  }
}

// Задача 2: Перевірка масиву чисел та підрахунок суми
function checkArrayOfNumbers(param: any): void {
  if (
    Array.isArray(param) &&
    param.every(item => typeof item === "number")
  ) {
    const sum = param.reduce((acc, val) => acc + val, 0);
    console.log(`Сума чисел: ${sum}`);
  } else {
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
