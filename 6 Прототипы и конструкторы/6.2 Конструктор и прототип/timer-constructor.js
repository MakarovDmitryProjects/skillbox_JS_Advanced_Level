// функция-конструктор
function TimerDisplay(seconds) {
  if (typeof seconds !== "number" || seconds < 1) {
    throw new TypeError("Секунды должны быть числом больше либо равен 1");
  }
  this.startTime = seconds;
  this.currentTime = seconds;
}

const timer = new TimerDisplay(60);
console.log(timer); // => TimerDisplay {startTime: 60, currentTime: 60}

// массив с методами
const methods = {
  // запустить таймер
  start() {
    this.interval = setInterval(() => this.tick(), 1000);
  },

  // поставить на паузу
  pause() {
    clearInterval(this.interval);
  },

  // сбросить
  reset() {
    this.pause();
    this.currentTime = this.startTime;
  },

  // этот метод контролирует, что таймер доходит строго до 0
  // и останавливает его при необходимости
  tick() {
    if (this.currentTime <= 1) {
      this.currentTime = 0;
      this.pause();
      return;
    }
    --this.currentTime;
  },
};

// соединяем функцию и методы
Object.assign(TimerDisplay.prototype, methods);
// TimerDisplay.prototype = methods; // лучше так не делать, так как тут происходит перезапись прототипа, а не обновление

// добавляем геттеры и сеттеры
Object.defineProperty(TimerDisplay.prototype, "currentTime", {
  // установка текущего времени
  set(time) {
    this._currentTime = time;
    if (this.displayElement) this.displayElement.textContent = time;
  },

  // получение текущего времени
  get() {
    return this._currentTime;
  }
})