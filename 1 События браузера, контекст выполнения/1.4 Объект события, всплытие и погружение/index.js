document.body.addEventListener("mousemove", function(event) {
  // this - <body>
  console.log(this);
  // event - обънет события
  console.log(event);
});

// ПОказываем, какую кнопку нажал пользователь
document.addEventListener("keyup", function(event) {
  // key - свойство объекта события, название нажатой кнопки
  console.log("Нажата кнопка", event.key);
});

document.addEventListener("click", event => {
  // Элемент, породивший событие
  event.target;
  // Элемент, на котором сработал обработчик
  event.currentTarget; // === this
});