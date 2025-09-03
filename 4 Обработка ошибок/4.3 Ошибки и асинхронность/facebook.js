// async - await
(async () => {
  try {
    // 2.1            1.1
    const res = await fetch("https://facebook.com");
    console.log("После получение ответа от Facebook");
    // 3.1             2.2
    const data = await res.json();
    console.log("После получения тела ответа");
  } catch (error) {
    console.log(`Не удалось получить ответ от Facebook: ${error.message}`);
  }
})();

// 1.2
console.log("Пытаемся получить главную страницу Facebook");

// Promise
fetch("https://facebook.com")
  .then((res) => {
    console.log("После получение ответа от Facebook");
    return res.json();
  })
  .then((data) => {
    console.log("После получения тела ответа");
    return data;
  })
  .catch((error) => {
    console.log(`Не удалось получить ответ от Facebook: ${error.message}`);
    return { title: "И без ответа справимся" };
  })
  .then((arg) => console.log(arg));

console.log("Пытаемся получить главную страницу Facebook");

// finally
fetch("https://facebook.com")
  .then((res) => {
    console.log("После получение ответа от Facebook");
    return res.json();
  })
  .then((data) => {
    console.log("После получения тела ответа");
    return data;
  })
  .finally(() => {
    console.log("Окончание загрузки");
  });

console.log("Начало загрузки");
