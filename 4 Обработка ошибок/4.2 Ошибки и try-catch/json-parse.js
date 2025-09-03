// Без отлова ошибок, программа сломается
// и прекратит выполнение в момент возникновения ошибки
function getJsonProperty(json, prop) {
  const obj = JSON.parse(json);
  return obj[prop];
}

getJsonProperty("Я не Json", "prop"); // Ошибка, первое значение не Json
getJsonProperty("null", "name"); // Ошибка, у объекта нет свойства name
console.log("Я никогда не выведусь"); // Не выведится, так как выше есть ошибки


// При отлове ошибок, программа выведет пользователю ошибку,
// но при этом продолжит свою работу
function getJsonProperty(json, prop) {
  try {
    const obj = JSON.parse(json);
    return obj[prop];
  } catch (error) {
    switch (error.name) {
      case "SyntaxError":
        console.log("Не удалось разобрать JSON строку");
        break;
      case "TypeError":
        console.log("В JSON содержится пустое значение");
        break;
      default:
        throw error;
    }
  }
  return null;
}

getJsonProperty("Я не Json", "prop"); // Ошибка, первое значение не Json
getJsonProperty("null", "name"); // Ошибка, у объекта нет свойства name
console.log("Я всё равно выведусь"); // Выведится, так как ошибки обработаны
