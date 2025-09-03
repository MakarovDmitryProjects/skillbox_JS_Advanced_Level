// Без работы с ошибками
function getFullName(person) {
  console.log(`${person.name} ${person.secondName} ${person.surname}`);
}

console.log(getFullName(true)); // undefined undefined undefined
console.log(getFullName("Строка")); // undefined undefined undefined
console.log(getFullName(100500)); // undefined undefined undefined
console.log(getFullName({ name: "Тимофей" })); // Тимофей undefined undefined

// С обработкой ошибок
function getFullName(person) {
  if (!person) {
    throw new TypeError("Передано пустое значение");
  }
  if (!person.name || !person.secondName || !person.surname) {
    throw new TypeError("У переданного объекта отсутствуют нужные свойства");
  }
  return `${person.name} ${person.secondName} ${person.surname}`;
}

try {
  console.log(getFullName({ name: "Тимофей" }));
} catch (error) {
  if (error.name === "TypeError") {
    console.log(`Произошла ошибка при формировании ФИО: ${error.message}`);
  } else {
    throw error;
  }
}
