// ==Завдання 1==
const fruits = ["Яблуко", "Груша", "Апельсин", "Ківі", "Банан"];
console.log("Перший фрукт:", fruits[0]);
console.log("Останній фрукт:", fruits[fruits.length - 1]);
console.log("Кількість елементів:", fruits.length);

// ==Завдання 2==
for (let i = 2; i <= 10; i += 2) {
  console.log("Число:", i);
}

// ==Завдання 3==
let number = prompt("Введіть число більше 100:");
while (number !== null && Number(number) <= 100) {
  number = prompt("Введіть число більше 100:");
}

// ==Завдання 4==
const users = [
  { id: 1, name: "Оля" },
  { id: 2, name: "Аня" },
  { id: 3, name: "Юля" }
];

const names = users.map(user => user.name);
console.log("Масив імен:", names);

// ==Завдання 5==
const girls = [
  { age: 23, name: "Оля" },
  { age: 29, name: "Аня" },
  { age: 10, name: "Юля" }
];

let sum = 0;
for (let i = 0; i < girls.length; i++) {
  sum += girls[i].age;
}

console.log("Середній вік:", (sum / girls.length).toFixed(2));

// ==Завдання 6==
const styles = [];
styles.push("Джаз");
styles.push("Блюз");
styles.push("Рок-н-рол");

console.log("Видалений елемент:", styles.pop());
console.log("Фінальний масив:", styles);1