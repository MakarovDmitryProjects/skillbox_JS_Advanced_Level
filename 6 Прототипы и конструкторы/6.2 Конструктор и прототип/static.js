// статические члены класса
class Human {
  static x = 10;

  static get Название() {
    return 40;
  }

  static getKindName() {
    return "Человек";
  }
}

// без использования класса (функция-конструктор)
function Human() {}
Human.getKindName = function () {
  return "Человек";
};

// определение значения
Human.x = 10;

// определение геттеров и сеттеров
Object.defineProperty(Human, "Название", {
  get() {
    return 42;
  },
});
