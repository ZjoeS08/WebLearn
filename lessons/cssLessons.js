// v2 patch: soft CSS normalization for flexible whitespace formatting
const normalizeCss = (s) => {
  if (typeof s !== "string") return "";
  return s
    .replace(/\/\*[\s\S]*?\*\//g, "") // remove comments
    .replace(/<style[^>]*>/gi, "")
    .replace(/<\/style>/gi, "")
    .replace(/;\s*}/g, ";}")      // allow newlines/spaces before }
    .replace(/}\s*}/g, "}}")      // allow whitespace between closing braces
    .replace(/\s+/g, " ")
    .trim();
};

export const cssLessons = {
  1: {
    title: "Введение в CSS",
    theory: `
        <h3>Что такое CSS?</h3>
        <p>CSS (Cascading Style Sheets) - это язык стилей, который используется для описания внешнего вида HTML-документа.</p>
        
        <h3>Основные способы подключения CSS</h3>
        <ul>
            <li>Внешний файл CSS (рекомендуемый способ):
                <pre><code>&lt;link rel="stylesheet" href="styles.css"&gt;</code></pre>
            </li>
            <li>Внутренний CSS в теге style:
                <pre><code>&lt;style&gt;
      p { color: blue; }
  &lt;/style&gt;</code></pre>
            </li>
            <li>Встроенный CSS через атрибут style:
                <pre><code>&lt;p style="color: blue;"&gt;Текст&lt;/p&gt;</code></pre>
            </li>
        </ul>
  
        <h3>Базовый синтаксис</h3>
        <pre><code>селектор {
      свойство: значение;
      свойство: значение;
  }</code></pre>
      `,
    tasks: [
      {
        id: 1,
        title: "Подключение CSS",
        description:
          "Создайте внешний CSS файл и подключите его к HTML документу",
        correctAnswer: `<link rel="stylesheet" href="styles.css">`,
        hints: [
          "Используйте тег link",
          "Укажите атрибут rel='stylesheet'",
          "В href укажите путь к файлу",
        ],
        test: (answer) => {
          const regex = /<link\s+rel="stylesheet"\s+href="[^"]+">/;
          return regex.test(normalizeCss(answer));
        },
      },
      {
        id: 2,
        title: "Базовые стили",
        initialCode: `<style>\n</style>\n<p>Hello World</p>`,
        description:
          "Напишите CSS правило, которое сделает все параграфы синего цвета",
        correctAnswer: `p {
      color: blue;
  }`,
        hints: [
          "Используйте селектор p",
          "Свойство color задает цвет текста",
          "Не забудьте про точку с запятой после значения",
        ],
        test: (answer) => {
          const a = normalizeCss(answer);
          // Accept either raw CSS or CSS wrapped in <style>...</style>
          return /\bp\s*\{[\s\S]*?\bcolor\s*:\s*blue\s*;[\s\S]*?\}/i.test(a);
        },
      },
    ],
  },
  2: {
    title: "Селекторы CSS",
    theory: `
        <h3>Типы селекторов</h3>
        <p>CSS использует селекторы для выбора элементов, которые нужно стилизовать:</p>
        
        <div class="example-block">
            <pre><code>/* Селектор элемента */
  p { color: blue; }
  
  /* Селектор класса */
  .highlight { background: yellow; }
  
  /* Селектор ID */
  #header { font-size: 24px; }
  
  /* Вложенные селекторы */
  div p { margin: 10px; }
  
  /* Комбинированные селекторы */
  .container > p { padding: 5px; }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        title: "Использование классов",
        initialCode: `<style>\n</style>\n<p class="important">Hello World</p>`,
        description:
          "Создайте стили для класса 'important' с красным цветом текста и жирным начертанием",
        correctAnswer: `.important {
      color: red;
      font-weight: bold;
  }`,
        hints: [
          "Используйте точку перед именем класса",
          "Задайте color: red",
          "font-weight: bold делает текст жирным",
        ],
        test: (answer) => {
          const regex =
            /^\.important\s*{\s*color\s*:\s*red\s*;\s*font-weight\s*:\s*bold\s*;\s*}$/;
          return regex.test(normalizeCss(answer));
        },
      },
      {
        id: 2,
        title: "Вложенные селекторы",
        initialCode: `<style>\n</style>\n<div class="content"><p>Hello World</p></div>`,
        description: "Стилизуйте все параграфы внутри div с классом 'content'",
        correctAnswer: `.content p {
      margin: 10px;
      padding: 5px;
  }`,
        hints: [
          "Используйте пробел между селекторами",
          "Начните с класса .content",
          "Добавьте селектор p",
        ],
        test: (answer) => {
          const regex =
            /^\.content\s+p\s*{\s*margin\s*:\s*10px\s*;\s*padding\s*:\s*5px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  3: {
    title: "Блочная модель",
    theory: `
        <h3>Box Model (Блочная модель)</h3>
        <p>Каждый элемент в CSS представлен как прямоугольный блок:</p>
        
        <div class="example-block">
            <ul>
                <li>content - содержимое</li>
                <li>padding - внутренние отступы</li>
                <li>border - границы</li>
                <li>margin - внешние отступы</li>
            </ul>
            <pre><code>.box {
      width: 200px;
      padding: 20px;
      border: 1px solid black;
      margin: 10px;
  }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        title: "Создание блока",
        initialCode: `<style>\n</style>\n<div class="box"></div>`,
        description: "Создайте блок шириной 300px с отступами и границей",
        correctAnswer: `.box {
      width: 300px;
      padding: 20px;
      margin: 15px;
      border: 2px solid #333;
  }`,
        hints: [
          "Задайте фиксированную ширину",
          "Добавьте padding и margin",
          "Укажите стиль border",
        ],
        test: (answer) => {
          const regex =
            /^\.box\s*{\s*width\s*:\s*300px\s*;\s*padding\s*:\s*20px\s*;\s*margin\s*:\s*15px\s*;\s*border\s*:\s*2px\s*solid\s*#333\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  4: {
    title: "Flexbox",
    theory: `
        <h3>Flexbox Layout</h3>
        <p>Flexbox - это модель компоновки для создания гибких макетов:</p>
        
        <div class="example-block">
            <pre><code>.container {
      display: flex;
      justify-content: space-between;
      align-items: center;
  }
  
  .item {
      flex: 1;
  }</code></pre>
        </div>
  
        <h4>Основные свойства:</h4>
        <ul>
            <li>flex-direction</li>
            <li>justify-content</li>
            <li>align-items</li>
            <li>flex-wrap</li>
        </ul>
      `,
    tasks: [
      {
        id: 1,
        title: "Flex контейнер",
        initialCode: `<style>\n</style>\n`,
        description:
          "Создайте flex-контейнер с классом container и тремя элементами с классом item, расположенными по центру",
        correctAnswer: `.container {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
  }
  
  .item {
      flex: 1;
  }`,
        hints: [
          "Начните с display: flex",
          "Используйте justify-content для горизонтального выравнивания",
          "align-items для вертикального выравнивания",
        ],
        test: (answer) => {
          const regex =
            /^\.container\s*{\s*display\s*:\s*flex\s*;\s*justify-content\s*:\s*center\s*;\s*align-items\s*:\s*center\s*;\s*gap\s*:\s*20px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  5: {
    title: "Grid Layout",
    theory: `
        <h3>CSS Grid</h3>
        <p>Grid - это двумерная система компоновки:</p>
        
        <div class="example-block">
            <pre><code>.grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 20px;
  }
  
  .item {
      grid-column: span 2;
  }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        title: "Создание сетки",
        initialCode: `<style>\n</style>\n<div class="grid"><div class="item">1</div><div class="item">2</div><div class="item">3</div><div class="item">4</div></div>`,
        description: "Создайте grid-сетку 2x2 с отступами между элементами",
        correctAnswer: `.grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 200px);
      gap: 20px;
  }`,
        hints: [
          "Используйте display: grid",
          "Задайте columns и rows",
          "Добавьте gap между элементами",
        ],
        test: (answer) => {
          const regex =
            /^\.grid\s*{\s*display\s*:\s*grid\s*;\s*grid-template-columns\s*:\s*repeat\(2,\s*1fr\)\s*;\s*grid-template-rows\s*:\s*repeat\(2,\s*200px\)\s*;\s*gap\s*:\s*20px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  6: {
    title: "Адаптивный дизайн и медиа-запросы",
    theory: `
        <h3>Media Queries</h3>
        <p>Медиа-запросы позволяют применять стили в зависимости от характеристик устройства:</p>
        
        <div class="example-block">
            <pre><code>/* Мобильные устройства */
  @media (max-width: 768px) {
      .container {
          flex-direction: column;
      }
  }
  
  /* Планшеты */
  @media (min-width: 769px) and (max-width: 1024px) {
      .container {
          padding: 20px;
      }
  }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        title: "Адаптивное меню",
        initialCode: `<style>\n</style>\n<div class="nav-menu"><div class="nav-item">Item 1</div><div class="nav-item">Item 2</div><div class="nav-item">Item 3</div></div>`,
        description: "Создайте медиа-запрос для мобильного меню",
        correctAnswer: `@media (max-width: 768px) {
      .nav-menu {
          display: flex;
          flex-direction: column;
          width: 100%;
      }
      .nav-item {
          width: 100%;
          text-align: center;
          padding: 10px;
      }
  }`,
        hints: [
          "Используйте max-width для мобильных устройств",
          "Измените flex-direction на column",
          "Настройте ширину элементов",
        ],
        test: (answer) => {
          const regex =
            /^@media\s*\(max-width\s*:\s*768px\)\s*{\s*\.nav-menu\s*{\s*display\s*:\s*flex\s*;\s*flex-direction\s*:\s*column\s*;\s*width\s*:\s*100%\s*;\s*}\s*\.nav-item\s*{\s*width\s*:\s*100%\s*;\s*text-align\s*:\s*center\s*;\s*padding\s*:\s*10px\s*;\s*}\s*}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  7: {
    title: "Трансформации и анимации",
    theory: `
        <h3>CSS Animations & Transforms</h3>
        <p>CSS позволяет создавать анимации и трансформации элементов:</p>
        
        <div class="example-block">
            <pre><code>/* Трансформация */
  .element {
      transform: rotate(45deg) scale(1.2);
  }
  
  /* Анимация */
  @keyframes slide {
      from { transform: translateX(0); }
      to { transform: translateX(100px); }
  }
  
  .animated {
      animation: slide 2s ease infinite;
  }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        title: "Создание анимации",
        initialCode: `<style>\n</style>\n<div class="element">Element</div>`,
        description: "Создайте анимацию пульсации элемента",
        correctAnswer: `@keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); }
      100% { transform: scale(1); }
  }
  
  .pulse {
      animation: pulse 2s infinite;
  }`,
        hints: [
          "Определите keyframes",
          "Используйте transform: scale",
          "Примените анимацию к классу",
        ],
        test: (answer) => {
          const regex =
            /^@keyframes\s*pulse\s*{\s*0%\s*{\s*transform\s*:\s*scale\(1\)\s*;}\s*50%\s*{\s*transform\s*:\s*scale\(1.1\)\s*;}\s*100%\s*{\s*transform\s*:\s*scale\(1\)\s*;}}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  8: {
    title: "Псевдоклассы и псевдоэлементы",
    theory: `
        <h3>Псевдоклассы</h3>
        <p>Псевдоклассы позволяют изменять стиль элементов при определенных состояниях:</p>
        
        <div class="example-block">
            <pre><code>a:hover { color: red; }
  a:focus { outline: none; }</code></pre>
        </div>
        <h3>Псевдоэлементы</h3>
        <p>Псевдоэлементы позволяют стилизовать части элементов:</p>
        
        <div class="example-block">
            <pre><code>p::first-letter {
      font-size: 2em;
      font-weight: bold;
  }</code></pre>
        </div>
      `,
    tasks: [
      {
        id: 1,
        initialCode: `<style>\n</style>\n<a href="#">Link</a>`,
        title: "Использование псевдокласса",
        description: "Сделайте ссылку красной при наведении курсора",
        correctAnswer: `a:hover {
      color: red;
  }`,
        hints: ["Используйте :hover", "Не забудьте задать цвет"],
        test: (answer) => {
          const regex = /^a\s*:hover\s*{\s*color\s*:\s*red\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  9: {
    title: "Стилизация форм",
    theory: `
          <h3>Стилизация форм</h3>
          <p>CSS предоставляет мощные инструменты для стилизации элементов формы. Мы можем изменять внешний вид полей ввода, кнопок, чекбоксов и других элементов формы.</p>
          
          <div class="example-block">
              <pre><code>input[type="text"] {
        border: 2px solid #ccc;
        padding: 10px;
        font-size: 16px;
    }
    
    button {
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border: none;
        cursor: pointer;
    }
    
    button:hover {
        background-color: #45a049;
    }</code></pre>
          </div>
    
          <h4>Типы элементов форм:</h4>
          <ul>
              <li><strong>input</strong> — для различных типов данных (текст, число, пароль и т.д.)</li>
              <li><strong>textarea</strong> — для многострочного ввода текста</li>
              <li><strong>button</strong> — для создания кнопок</li>
          </ul>
        `,
    tasks: [
      {
        id: 1,
        title: "Стилизация поля ввода",
        initialCode: `<style>\n</style>\n<input type="text">`,
        description:
          "Стилизуйте поле ввода с типом text, чтобы оно имело 2px серую рамку и отступы по 10px",
        correctAnswer: `input[type="text"] {
        border: 2px solid #ccc;
        padding: 10px;
    }`,
        hints: [
          "Используйте селектор input[type='text']",
          "Укажите border для рамки",
          "Добавьте padding для отступов внутри поля ввода",
        ],
        test: (answer) => {
          const regex =
            /^input\s*\[type\s*=\s*"text"\]\s*{\s*border\s*:\s*2px\s*solid\s*#ccc\s*;\s*padding\s*:\s*10px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
      {
        id: 2,
        title: "Стилизация кнопки",
        initialCode: `<style>\n</style>\n<button>Submit</button>`,
        description:
          "Стилизуйте кнопку с фоновым цветом #4CAF50, белым текстом и изменением фона на #45a049 при наведении",
        correctAnswer: `button {
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border: none;
        cursor: pointer;
    }
    
    button:hover {
        background-color: #45a049;
    }`,
        hints: [
          "Используйте селектор button",
          "Задайте цвет фона и текста",
          "Не забудьте про эффект при наведении с помощью :hover",
        ],
        test: (answer) => {
          const regex =
            /^button\s*{\s*background-color\s*:\s*#4CAF50\s*;\s*color\s*:\s*white\s*;\s*padding\s*:\s*15px\s*20px\s*;\s*border\s*:\s*none\s*;\s*cursor\s*:\s*pointer\s*;}\s*button\s*:hover\s*{\s*background-color\s*:\s*#45a049\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
  10: {
    title: "Позиционирование элементов",
    theory: `
          <h3>Позиционирование в CSS</h3>
          <p>CSS предоставляет различные способы позиционирования элементов на странице. С помощью свойства <code>position</code> можно управлять размещением элементов относительно их нормального потока или относительно других элементов.</p>
    
          <h4>Типы позиционирования:</h4>
          <ul>
              <li><strong>static</strong> — стандартное поведение, элементы располагаются в порядке их появления в документе</li>
              <li><strong>relative</strong> — элементы могут быть смещены относительно их обычного положения</li>
              <li><strong>absolute</strong> — элементы располагаются относительно ближайшего позиционированного родительского элемента</li>
              <li><strong>fixed</strong> — элементы фиксируются относительно окна браузера</li>
              <li><strong>sticky</strong> — элемент ведет себя как относительный, пока не прокрутится до заданной позиции, после чего фиксируется</li>
          </ul>
    
          <h4>Пример:</h4>
          <pre><code>.container {
        position: relative;
    }
    
    .box {
        position: absolute;
        top: 10px;
        left: 20px;
    }</code></pre>
        `,
    tasks: [
      {
        id: 1,
        title: "Позиционирование блока",
        initialCode: `<style>\n</style>\n<div class="container"><div class="box"></div></div>`,
        description:
          "Создайте блок с классом .box, который будет позиционироваться абсолютно относительно родительского контейнера, отступая на 20px сверху и 30px слева",
        correctAnswer: `.container {
        position: relative;
    }
    
    .box {
        position: absolute;
        top: 20px;
        left: 30px;
    }`,
        hints: [
          "Убедитесь, что родительский элемент имеет position: relative",
          "Задайте позицию top и left для смещения",
          "Не забудьте про свойство position: absolute",
        ],
        test: (answer) => {
          const regex =
            /^\.container\s*{\s*position\s*:\s*relative\s*;}\s*\.box\s*{\s*position\s*:\s*absolute\s*;\s*top\s*:\s*20px\s*;\s*left\s*:\s*30px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
      {
        id: 2,
        title: "Фиксированное позиционирование",
        initialCode: `<style>\n</style>\n<div class="fixed"></div>`,
        description:
          "Создайте элемент с классом .fixed, который будет фиксироваться внизу экрана, даже при прокрутке страницы",
        correctAnswer: `.fixed {
        position: fixed;
        bottom: 0;
        width: 100%;
        background-color: #333;
        color: white;
        text-align: center;
        padding: 10px;
    }`,
        hints: [
          "Используйте position: fixed для фиксации элемента",
          "Задайте bottom: 0, чтобы элемент был внизу",
          "Не забудьте про background-color и padding",
        ],
        test: (answer) => {
          const regex =
            /^\.fixed\s*{\s*position\s*:\s*fixed\s*;\s*bottom\s*:\s*0\s*;\s*width\s*:\s*100%\s*;\s*background-color\s*:\s*#333\s*;\s*color\s*:\s*white\s*;\s*text-align\s*:\s*center\s*;\s*padding\s*:\s*10px\s*;}/;
          return regex.test(normalizeCss(answer));
        },
      },
    ],
  },
};