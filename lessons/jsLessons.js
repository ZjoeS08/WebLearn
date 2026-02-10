export const jsLessons = {
  1: {
    title: "Основы JavaScript",
    theory: `
            <h3>Введение в JavaScript</h3>
            <p>JavaScript - это язык программирования, который делает веб-страницы интерактивными.</p>
            
            <h4>Основные концепции:</h4>
            <div class="example-block">
                <pre><code>// Переменные
let message = "Привет";
const PI = 3.14;

// Типы данных
let string = "текст";
let number = 42;
let boolean = true;
let array = [1, 2, 3];
let object = { name: "John" };</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Работа с переменными",
        description: "Создайте переменные разных типов данных",
        correctAnswer: `let name = "John";
const age = 25;
let isStudent = true;
let hobbies = ["спорт", "музыка"];
let person = {
    name: "John",
    age: 25
};`,
        hints: [
          "Используйте let для изменяемых переменных",
          "const для постоянных значений",
          "Соблюдайте правила именования",
        ],
        test: (solution) => {
          try {
            const fn = new Function(
              `"use strict";\n` + solution + `\nreturn { name, age, isStudent, hobbies, person };`
            );
            const res = fn();
            return (
              typeof res.name === "string" &&
              typeof res.age === "number" &&
              typeof res.isStudent === "boolean" &&
              Array.isArray(res.hobbies) &&
              typeof res.person === "object" &&
              res.person &&
              res.person.name === "John" &&
              res.person.age === 25
            );
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  2: {
    title: "Операторы и условия",
    theory: `
            <h3>Операторы в JavaScript</h3>
            <p>JavaScript поддерживает различные типы операторов:</p>
            
            <div class="example-block">
                <pre><code>// Арифметические операторы
let sum = 5 + 3;
let diff = 10 - 5;
let product = 4 * 2;
let quotient = 15 / 3;

// Операторы сравнения
let isEqual = 5 === 5;
let isGreater = 10 > 5;
let isLess = 3 < 7;</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Использование операторов",
        description:
          "Напишите функцию calculateArea, которая вычисляет площадь прямоугольника",
        correctAnswer: `function calculateArea(width, height) {
    return width * height;
}

let area = calculateArea(5, 3);
console.log(area); // 15`,
        hints: [
          "Используйте оператор умножения *",
          "Создайте функцию с двумя параметрами",
          "Возвращайте результат умножения",
        ],

        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const wrappedCode = `(function() {
                ${solution}
                return calculateArea;
              })();`;

            const calculateArea = eval(wrappedCode);

            if (typeof calculateArea !== "function") return false;

            const testCases = [
              { width: 5, height: 3, expected: 15 },
              { width: 10, height: 2, expected: 20 },
              { width: 0, height: 10, expected: 0 },
              { width: 7, height: 7, expected: 49 },
            ];

            return testCases.every(({ width, height, expected }) => {
              return calculateArea(width, height) === expected;
            });
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  3: {
    title: "Функции",
    theory: `
            <h3>Функции в JavaScript</h3>
            <p>Функции - это блоки кода, которые можно переиспользовать:</p>
            
            <div class="example-block">
                <pre><code>// Объявление функции
function sayHello(name) {
    return "Привет, " + name;
}

// Стрелочная функция
const add = (a, b) => a + b;

// Функция как выражение
const multiply = function(x, y) {
    return x * y;
};</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Создание функций",
        description:
          "Создайте функцию calculateAverage, которая вычисляет среднее значение массива чисел",
        correctAnswer: `function calculateAverage(numbers) {
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    return sum / numbers.length;
}`,
        hints: [
          "Используйте метод reduce для суммирования",
          "Разделите сумму на длину массива",
          "Не забудьте проверить пустой массив",
        ],
        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const wrappedCode = `(function() {
                  ${solution}
                  return calculateAverage;
                })();`;

            const calculateAverage = eval(wrappedCode);

            if (typeof calculateAverage !== "function") return false;

            const testCases = [
              { numbers: [1, 2, 3, 4, 5], expected: 3 },
              { numbers: [10, 20, 30], expected: 20 },
              { numbers: [0, 0, 0], expected: 0 },
              { numbers: [], expected: NaN },
            ];

            return testCases.every(({ numbers, expected }) => {
              const result = calculateAverage(numbers);
              if (numbers.length === 0) {
                return Number.isNaN(result);
              }
              return result === expected;
            });
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  4: {
    title: "Массивы и методы массивов",
    theory: `
            <h3>Работа с массивами</h3>
            <p>Массивы в JavaScript имеют множество встроенных методов:</p>
            
            <div class="example-block">
                <pre><code>// Методы массивов
const numbers = [1, 2, 3, 4, 5];

// map - преобразование элементов
const doubled = numbers.map(x => x * 2);

// filter - фильтрация элементов
const evenNumbers = numbers.filter(x => x % 2 === 0);

// reduce - сведение к одному значению
const sum = numbers.reduce((acc, x) => acc + x, 0);</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Обработка массива",
        description:
          "Создайте функцию processArray, которая принимает массив чисел. Отфильтруйте массив чисел, оставив только четные, и умножьте каждое на 2",
        correctAnswer: `function processArray(numbers) {
    return numbers
        .filter(num => num % 2 === 0)
        .map(num => num * 2);
}`,
        hints: [
          "Сначала используйте filter",
          "Затем примените map",
          "Можно объединить методы в цепочку",
        ],
        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const wrappedCode = `(function() {
                ${solution}
                return processArray;
              })();`;

            const processArray = eval(wrappedCode);

            if (typeof processArray !== "function") return false;

            const testCases = [
              { numbers: [1, 2, 3, 4, 5], expected: [4, 8] },
              { numbers: [10, 15, 20], expected: [20, 40] },
              { numbers: [], expected: [] },
            ];

            return testCases.every(({ numbers, expected }) => {
              const result = processArray(numbers);
              return JSON.stringify(result) === JSON.stringify(expected);
            });
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  5: {
    title: "Объекты и методы объектов",
    theory: `
            <h3>Работа с объектами</h3>
            <p>Объекты - это коллекции свойств и методов:</p>
            
            <div class="example-block">
                <pre><code>// Создание объекта
const person = {
    name: "John",
    age: 30,
    sayHello() {
        return \`Привет, меня зовут \${this.name}\`;
    }
};

// Методы объектов
Object.keys(person);
Object.values(person);
Object.entries(person);</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Создание объекта",
        description:
          "Создайте объект book, представляющий книгу, с методом getInfo для вывода информации",
        correctAnswer: `const book = {
    title: "JavaScript для начинающих",
    author: "Джон Дое",
    year: 2024,
    getInfo() {
        return \`\${this.title} (\${this.author}, \${this.year})\`;
    }
};`,
        hints: [
          "Используйте литерал объекта {}",
          "Добавьте основные свойства",
          "Создайте метод с помощью краткой записи",
        ],
        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const wrappedCode = `(function() {
                ${solution}
                return book;
              })();`;

            const book = eval(wrappedCode);

            return (
              typeof book === "object" &&
              book.title &&
              book.author &&
              typeof book.getInfo === "function" &&
              book.getInfo().includes(book.title) &&
              book.getInfo().includes(book.author) &&
              book.getInfo().includes(book.year.toString())
            );
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  6: {
    title: "Асинхронное программирование",
    theory: `
      <h3>Промисы и async/await</h3>
      <p>Асинхронное программирование позволяет выполнять операции без блокировки основного потока. В JavaScript для этого используются промисы и async/await.</p>
      
      <div class="example-block">
        <pre><code>// Пример промиса с задержкой
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  
  // Пример асинхронной функции
  async function fetchData() {
    await delay(1000); // Ждём 1 секунду
    return "Данные загружены";
  }</code></pre>
      </div>
    `,
    tasks: [
      {
        id: 1,
        title:
          "Здесь нет задания, можете нажать на запустить код и двигаться дальше.",
        description: "",
        correctAnswer: `async function loadData() {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return "Данные загружены";
  }`,
        hints: ["", "", ""],
        test: async (solution) => {
          try {
            if (
              !solution ||
              typeof solution !== "string" ||
              solution.trim() === ""
            )
              return false;

            try {
              new Function(solution);
            } catch (e) {
              return false;
            }

            if (
              !solution.includes("async function loadData") ||
              !solution.includes("await") ||
              !solution.includes("setTimeout")
            ) {
              return false;
            }

            const sandbox = {
              console: { log: () => {} },
            };

            let setTimeoutCalled = false;
            let setTimeoutDelay = 0;

            const originalSetTimeout = global.setTimeout;
            global.setTimeout = (callback, delay) => {
              setTimeoutCalled = true;
              setTimeoutDelay = delay;
              originalSetTimeout(callback, delay);
            };

            const wrappedCode = `(function() {
                "use strict";
                ${solution}
                if (typeof loadData !== "function") return false;
                return loadData;
              })();`;

            let loadData;
            try {
              loadData = eval(wrappedCode);
            } catch (e) {
              global.setTimeout = originalSetTimeout;
              return false;
            }

            if (typeof loadData !== "function") {
              global.setTimeout = originalSetTimeout;
              return false;
            }
            const startTime = Date.now();
            let result;
            try {
              result = await loadData();
            } catch (e) {
              global.setTimeout = originalSetTimeout;
              return false;
            }
            const endTime = Date.now();

            global.setTimeout = originalSetTimeout;

            return (
              setTimeoutCalled &&
              setTimeoutDelay === 1000 &&
              result === "Данные загружены" &&
              endTime - startTime >= 1000 &&
              endTime - startTime <= 1100
            );
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  7: {
    title: "DOM-манипуляции",
    theory: `
            <h3>Работа с DOM</h3>
            <p>DOM позволяет JavaScript взаимодействовать с HTML:</p>
            
            <div class="example-block">
                <pre><code>// Выбор элементов
const element = document.querySelector('.class');
const elements = document.querySelectorAll('.class');

// Изменение элементов
element.textContent = 'Новый текст';
element.innerHTML = '<span>HTML</span>';
element.classList.add('active');</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Манипуляции с DOM",
        description:
          "Создайте функцию addItemToList для добавления элементов в список",
        correctAnswer: `function addItemToList(text) {
    const list = document.querySelector('#itemList');
    const li = document.createElement('li');
    li.textContent = text;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.onclick = () => li.remove();
    
    li.appendChild(deleteBtn);
    list.appendChild(li);
}`,
        hints: [
          "Используйте createElement",
          "Добавьте обработчик для удаления",
          "Используйте appendChild",
        ],
        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const testContainer = document.createElement("div");
            testContainer.innerHTML = '<ul id="itemList"></ul>';
            document.body.appendChild(testContainer);

            const wrappedCode = `(function() {
                  ${solution}
                  return addItemToList;
                })();`;

            const addItemToList = eval(wrappedCode);

            if (typeof addItemToList !== "function") {
              document.body.removeChild(testContainer);
              return false;
            }

            addItemToList("Test Item");
            const listItem = testContainer.querySelector("#itemList li");
            document.body.removeChild(testContainer);

            return listItem && listItem.textContent.includes("Test Item");
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  8: {
    title: "События и обработчики",
    theory: `
            <h3>Обработка событий</h3>
            <p>События позволяют реагировать на действия пользователя:</p>
            
            <div class="example-block">
                <pre><code>// Добавление обработчиков
element.addEventListener('click', handleClick);

// Объект события
function handleClick(event) {
    event.preventDefault();
    event.stopPropagation();
    console.log(event.target);
}</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Обработка событий",
        description:
          "Создайте форму с валидацией при отправке. Для отправки данных создайте функцию handleSubmit",
        correctAnswer: `function handleSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const email = form.email.value;
    const password = form.password.value;
    
    if (!email || !password) {
        alert('Заполните все поля');
        return;
    }
    
    if (!email.includes('@')) {
        alert('Некорректный email');
        return;
    }
    
    console.log('Форма отправлена', { email, password });
}`,
        hints: [
          "Используйте preventDefault()",
          "Проверяйте заполненность полей",
          "Добавьте базовую валидацию email",
        ],
        test: (solution) => {
          try {
            const testContainer = document.createElement("div");
            testContainer.innerHTML = `
                    <form id="testForm">
                      <input type="text" name="email" value="test@example.com" />
                      <input type="password" name="password" value="123456" />
                      <button type="submit">Submit</button>
                    </form>
                  `;
            document.body.appendChild(testContainer);

            let consoleCalled = false;
            const originalConsoleLog = console.log;

            console.log = () => {
              consoleCalled = true;
            };

            const wrappedCode = `(function() {
                    ${solution}
                    return handleSubmit;
                  })();`;

            const handleSubmit = eval(wrappedCode);

            if (typeof handleSubmit !== "function") {
              document.body.removeChild(testContainer);
              console.log = originalConsoleLog;
              return false;
            }

            const form = testContainer.querySelector("#testForm");
            form.addEventListener("submit", handleSubmit);
            form.dispatchEvent(
              new Event("submit", { bubbles: true, cancelable: true })
            );

            document.body.removeChild(testContainer);
            console.log = originalConsoleLog;

            return consoleCalled;
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
  9: {
    title: "Модули и современный JavaScript",
    theory: `
            <h3>Модульная система</h3>
            <p>Современный JavaScript использует модули для организации кода:</p>
            
            <div class="example-block">
                <pre><code>// Экспорт
export function helper() { }
export const config = { };

// Именованный экспорт
export { helper, config };

// Импорт
import { helper, config } from './module.js';
import * as module from './module.js';</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Создание модуля",
        description: "Импортируйте и экспортируйте функцию из utils.js",
        correctAnswer: `// utils.js
export function formatDate(date) {
    return new Date(date).toLocaleDateString();
}

export function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

export const config = {
    dateFormat: 'short',
    language: 'ru'
};`,
        hints: [
          "Используйте export для функций",
          "Экспортируйте конфигурацию",
          "Группируйте связанные функции",
        ],
        test: (solution) => {
          const s = (solution || "").trim();
          // Soft check: accept a single-file module (utils.js) with exports
          const hasFormatDate = /export\s+function\s+formatDate\s*\(/.test(s);
          const hasCapitalize = /export\s+function\s+capitalize\s*\(/.test(s);
          const hasConfig = /export\s+const\s+config\s*=\s*{[\s\S]*}/.test(s);
          return hasFormatDate && hasCapitalize && hasConfig;
        },
      },
    ],
  },
  10: {
    title: "Современные возможности ES6+",
    theory: `
            <h3>Новые возможности JavaScript</h3>
            <p>Современный JavaScript включает множество удобных возможностей:</p>
            
            <div class="example-block">
                <pre><code>// Деструктуризация
const { name, age } = person;
const [first, ...rest] = array;

// Spread оператор
const newArray = [...array];
const newObject = { ...object };

// Optional chaining
const value = object?.property?.field;</code></pre>
            </div>
        `,
    tasks: [
      {
        id: 1,
        title: "Современный синтаксис",
        description:
          "Создайте функцию processData. Используйте современные возможности JS для обработки данных",
        correctAnswer: `function processData(data) {
    const { users = [], config = {} } = data;
    
    const processedUsers = users.map(({ name, age, ...rest }) => ({
        fullName: name,
        yearOfBirth: new Date().getFullYear() - age,
        ...rest
    }));
    
    return {
        ...config,
        users: processedUsers,
        timestamp: new Date().toISOString()
    };
}`,
        hints: [
          "Используйте деструктуризацию",
          "Применяйте spread оператор",
          "Задайте значения по умолчанию",
        ],
        test: (solution) => {
          try {
            const sandbox = {
              console: { log: () => {} },
            };

            const wrappedCode = `(function() {
                ${solution}
                return processData;
              })();`;

            const processData = eval(wrappedCode);

            if (typeof processData !== "function") return false;

            const testData = {
              users: [
                { name: "Alice", age: 25 },
                { name: "Bob", age: 30 },
              ],
              config: { theme: "dark" },
            };

            const result = processData(testData);
            return (
              result.users.length === 2 &&
              result.users[0].fullName === "Alice" &&
              result.users[1].yearOfBirth === new Date().getFullYear() - 30
            );
          } catch (e) {
            return false;
          }
        },
      },
    ],
  },
};