import { isValidEmail } from "./validations";

test("Проверка email должна пропускать корректные значения", () => {
  expect(isValidEmail("email@email.com")).toBe(true);
});

test("Проверка email не должна пропускать пробелы", () => {
  expect(isValidEmail("email email@email.com")).toBe(false);
});
