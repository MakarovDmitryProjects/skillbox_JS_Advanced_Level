// создаём и возвращаем заголовок приложения
function createAppTitle(title) {
  let appTitle = document.createElement("h2"); // создаём заголовок h2
  appTitle.innerHTML = title; // передаём текст заголовка
  return appTitle; // возвращаем DOM элемент (тэг h2 с текстом)
}

// создаём и возвращаем форму для создания дела
function createTodoItemForm() {
  let form = document.createElement("form"); // создаём сам элемент формы
  let input = document.createElement("input"); // создаём поле для ввода
  let buttonWraper = document.createElement("div"); // создаём дополнительный div для правильной стилизации кнопки в стилях bootstrap
  let button = document.createElement("button"); // создаём сам кнопку

  // расставляем атрибуты (классы и тексты) элементам
  form.classList.add("input-group", "mb-3");
  input.classList.add("form-control");
  input.placeholder = "Введите название нового дела";
  buttonWraper.classList.add("input-group-append");
  button.classList.add("btn", "btn-primary");
  button.textContent = "Добавить дело";

  // объединяем DOM элементы в единую структуру
  buttonWraper.append(button);
  form.append(input);
  form.append(buttonWraper);

  // итого что получится в html разметке
  // <form className="input-group mb-3">
  //   <input className="form-control" placeholder="Введите название нового дела">
  //   <div className="input-group-append">
  //     <button className="btn btn-primary">Добавить дело</button>
  //   </div>
  // </form>

  return {
    form,
    input,
    button,
  };
}

// создаём и возвращаем список элементов
function createTodoList() {
  let list = document.createElement("ul");
  list.classList.add("list-group");
  return list;
}

function createTodoItemElement(todoItem, { onDone, onDelete }) {
  const doneClass = "list-group-item-success";

  let item = document.createElement("li");
  // кнопки помещаем в элемент, который красипо покажет их в одной группе
  let buttonGroup = document.createElement("div");
  let doneButton = document.createElement("button");
  let deleteButton = document.createElement("button");

  // устанавливаем стили для элемента списка, а так же для размещения кнопок
  // в его части с помощью flex
  item.classList.add(
    "list-group-item",
    "d-flex",
    "justify-content-between",
    "align-items-center"
  );
  if (todoItem.done) {
    item.classList.add(doneClass);
  }
  item.textContent = todoItem.name;

  buttonGroup.classList.add("btn-group", "btn-group-sm");
  doneButton.classList.add("btn", "btn-success");
  doneButton.textContent = "Готово";
  deleteButton.classList.add("btn", "btn-danger");
  deleteButton.textContent = "Удалить";

  // добавляем обработчики на кнопки
  doneButton.addEventListener("click", function () {
    onDone({ todoItem, element: item });
    item.classList.toggle(doneClass, todoItem.done);
  });
  deleteButton.addEventListener("click", function () {
    onDelete({ todoItem, element: item });
  });

  // вкладываем кнопки в отдельный элемент, чтобы они объединились в один блок
  buttonGroup.append(doneButton);
  buttonGroup.append(deleteButton);
  item.append(buttonGroup);

  return item;
}

async function createTodoApp(container, title, owner) {
  // вызываем все наши функции
  const todoAppTitle = createAppTitle(title);
  const todoItemForm = createTodoItemForm();
  const todoList = createTodoList();
  const handlers = {
    onDone({ todoItem }) {
      todoItem.done = !todoItem.done;
      fetch(`http://localhost:3000/api/todos/${todoItem.id}`, {
        method: "PATCH",
        body: JSON.stringify({ done: todoItem.done }),
        headers: {
          "Content-Type": "application/json",
        },
      });
    },
    onDelete({ todoItem, element }) {
      if (!confirm("Вы уверены?")) {
        return;
      }
      element.remove();
      fetch(`http://localhost:3000/api/todos/${todoItem.id}`, {
        method: "DELETE",
      });
    },
  };

  // результат работы функций размещаем внутри контейнера
  container.append(todoAppTitle);
  container.append(todoItemForm.form);
  container.append(todoList);

  // отправляем запрос на список всех дел
  const response = await fetch(
    `http://localhost:3000/api/todos?owner=${owner}`
  );
  const todoItemList = await response.json();

  todoItemList.forEach((todoItem) => {
    const todoItemElement = createTodoItemElement(todoItem, handlers);
    todoList.append(todoItemElement);
  });

  // браузер создает событие submit на форме по нажатию Enter или на кнопку создания дела
  todoItemForm.form.addEventListener("submit", async (e) => {
    // эта строчка необходима, чтобы предотвратить стандартное действие браузера
    // в данном случае мы не хотим, чтобы страница перезагружалась при отправке формы
    e.preventDefault();

    // игнорируем создание элемента, если пользователь ничего не ввёл в поле
    if (!todoItemForm.input.value) {
      return;
    }

    const response = await fetch("http://localhost:3000/api/todos", {
      method: "POST",
      body: JSON.stringify({
        name: todoItemForm.input.value.trim(),
        owner,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const todoItem = await response.json();

    // помещаем в переменную результат выполнения функции createTodoItem
    const todoItemElement = createTodoItemElement(todoItem, handlers);

    // создаём и добавляем в список новое дело с названием из поля для ввода
    todoList.append(todoItemElement);
    // обнуляем значение в поле, чтобы не пришлось стирать его вручную
    todoItemForm.input.value = "";
  });
}

export { createTodoApp };
