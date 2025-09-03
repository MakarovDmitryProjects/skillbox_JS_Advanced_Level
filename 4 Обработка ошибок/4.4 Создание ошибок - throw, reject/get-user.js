async function getUser(id) {
  const res = await fetch(`https://gorest.co.in/public/v2/users/${id}`);
  const data = await res.json();
  if (res.status !== 200) {
    const error = new Error("Не удалось получить объект пользователя из API");
    error.statusCode = res.status;
  }
  return data;
}

getUser(8073824).then((user) => console.log(user));
getUser("fsefsef")
  .then((user) => console.log(user))
  .catch((error) => console.log(`Не удалось получить пользователя, код ошибка: ${error.statusCode}`));
