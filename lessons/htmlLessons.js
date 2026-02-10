export const htmlLessons = {
  1: {
    title: "Введение в HTML",
    theory: `
              <h2>Что такое HTML?</h2>
              <p>HTML (HyperText Markup Language) - это язык разметки, который используется для создания веб-страниц.</p>
              
              <h3>Основные понятия</h3>
              <ul>
                  <li>HTML - это стандартный язык разметки для создания веб-страниц</li>
                  <li>HTML описывает структуру веб-страниц с помощью разметки</li>
                  <li>HTML элементы - это строительные блоки HTML страниц</li>
                  <li>HTML элементы обозначаются тегами</li>
              </ul>
  
              <h3>Структура HTML документа</h3>
              <pre><code>&lt;!DOCTYPE html&gt;
  &lt;html&gt;
      &lt;head&gt;
          &lt;title&gt;Заголовок страницы&lt;/title&gt;
      &lt;/head&gt;
      &lt;body&gt;
          &lt;h1&gt;Мой первый заголовок&lt;/h1&gt;
          &lt;p&gt;Мой первый параграф.&lt;/p&gt;
      &lt;/body&gt;
  &lt;/html&gt;</code></pre>`,
    tasks: [
      {
        title: "Создание простой страницы",
        description: "Создайте HTML страницу с заголовком и параграфом текста",
        initialCode: "<h1>Мой заголовок</h1>\n",
        correctAnswer: "<h1>Мой заголовок</h1>\n<p>Мой параграф текста</p>",
        requiredTags: ["h1", "p"],
        hints: [
          "Используйте тег p для создания параграфа",
          "Не забудьте закрыть все теги",
          "Текст параграфа пишется между открывающим и закрывающим тегами",
        ],
        test: (inputValue) => {
          return inputValue.includes("<p>") && inputValue.includes("</p>");
        },
      },
    ],
  },
  2: {
    title: "Основные теги",
    theory: `
              <h2>Основные HTML теги</h2>
              <p>HTML использует "теги" для разметки текста:</p>
              
              <h3>Заголовки</h3>
              <p>HTML имеет шесть уровней заголовков:</p>
              <pre><code>&lt;h1&gt;Заголовок 1&lt;/h1&gt;
  &lt;h2&gt;Заголовок 2&lt;/h2&gt;
  &lt;h3&gt;Заголовок 3&lt;/h3&gt;
  &lt;h4&gt;Заголовок 4&lt;/h4&gt;
  &lt;h5&gt;Заголовок 5&lt;/h5&gt;
  &lt;h6&gt;Заголовок 6&lt;/h6&gt;</code></pre>`,
    tasks: [
      {
        title: "Работа с заголовками",
        description: "Создайте страницу с заголовками разных уровней",
        initialCode: "<h1>Главный заголовок</h1>\n",
        correctAnswer:
          "<h1>Главный заголовок</h1>\n<h2>Подзаголовок</h2>\n<h3>Малый заголовок</h3>",
        requiredTags: ["h1", "h2", "h3", "h4", "h5", "h6"],
        minCount: 3,
        hierarchy: true,
        hints: [
          "Используйте теги от h1 до h6",
          "Заголовки должны быть иерархичными",
          "h1 используется для главного заголовка страницы",
        ],
        test: (inputValue) => {
          const headers = inputValue.match(/<h[1-6]>.*?<\/h[1-6]>/g);
          return headers && headers.length >= 3;
        },
      },
    ],
  },
  3: {
    title: "Списки и ссылки",
    theory: `
              <h3>Типы списков</h3>
              <ul>
                  <li>Маркированный список (ul)</li>
                  <li>Нумерованный список (ol)</li>
                  <li>Список определений (dl)</li>
              </ul>
  
              <h4>Ссылки:</h4>
              <p>Тег &lt;a&gt; создаёт ссылки:</p>
              <pre><code>&lt;a href="https://example.com"&gt;Текст ссылки&lt;/a&gt;</code></pre>
          `,
    tasks: [
      {
        id: 1,
        title: "Создание списка",
        description: "Создайте маркированный список с тремя фруктами",
        initialCode: "<ul>\n",
        requiredTags: ["ul", "li"],
        minCount: 3,
        correctAnswer: `<ul>
        <li>Яблоко</li>
        <li>Банан</li>
        <li>Апельсин</li>
    </ul>`,
        hints: [
          "Используйте тег ul для маркированного списка",
          "Каждый элемент списка оберните в li",
          "Не забудьте закрыть все теги",
        ],
        test: (inputValue) => {
          const items = inputValue.match(/<li>(.*?)<\/li>/g);
          const hasUlClosed = inputValue.includes("</ul>");

          return items && items.length >= 3 && hasUlClosed;
        },
      },
      {
        id: 2,
        title: "Создание ссылки",
        description: "Создайте ссылку на Google",
        requiredTags: ["a"],
        correctAnswer: `<a href="https://www.google.com">Google</a>`,
        requiredAttributes: { a: ["href"] },
        hints: [
          "Используйте тег a",
          "Добавьте атрибут href с URL",
          "Укажите текст ссылки между тегами",
        ],
        test: (inputValue) => {
          const hasAnchorTag =
            inputValue.includes("<a") && inputValue.includes("</a>");
          const hasHrefAttribute = /<a\s+[^>]*href=["'][^"']*["']/i.test(
            inputValue
          );
          const containsGoogleText =
            inputValue.includes("Google") || inputValue.includes("google");

          return hasAnchorTag && hasHrefAttribute && containsGoogleText;
        },
      },
    ],
  },
  4: {
    title: "Изображения и мультимедиа",
    theory: `
              <h3>Работа с изображениями</h3>
              <p>Тег &lt;img&gt; используется для добавления изображений:</p>
              <pre><code>&lt;img src="путь_к_изображению.jpg" alt="описание"&gt;</code></pre>
              
              <h4>Атрибуты изображений:</h4>
              <ul>
                  <li>src - путь к файлу изображения</li>
                  <li>alt - альтернативный текст</li>
                  <li>width - ширина</li>
                  <li>height - высота</li>
              </ul>
  
              <h4>Видео и аудио:</h4>
              <pre><code>&lt;video src="video.mp4" controls&gt;&lt;/video&gt;
  &lt;audio src="audio.mp3" controls&gt;&lt;/audio&gt;</code></pre>
          `,
    tasks: [
      {
        id: 1,
        title: "Добавление изображения",
        description:
          "Добавьте изображение с путем 'cat.jpg' и альтернативным текстом 'Кот'",
        requiredTags: ["img"],
        requiredAttributes: { img: ["src", "alt"] },
        correctAnswer: `<img src="cat.jpg" alt="Кот">`,
        hints: [
          "Используйте тег img",
          "Укажите src и alt атрибуты",
          "Тег img не требует закрывающего тега",
        ],
        test: (inputValue) => {
          return (
            inputValue.includes("<img") &&
            inputValue.includes("src") &&
            inputValue.includes("alt") &&
            inputValue.includes("cat.jpg") &&
            inputValue.includes("Кот")
          );
        },
      },
      {
        id: 2,
        title: "Видео с управлением",
        description:
          "Добавьте видео с путем 'video.mp4' и элементами управления",
        requiredTags: ["video"],
        requiredAttributes: { video: ["src", "controls"] },
        correctAnswer: `<video src="video.mp4" controls></video>`,
        hints: [
          "Используйте тег video",
          "Добавьте атрибут controls",
          "Не забудьте закрывающий тег",
        ],
        test: (inputValue) => {
          return (
            inputValue.includes("<video") &&
            inputValue.includes("src") &&
            inputValue.includes("controls") &&
            inputValue.includes("video.mp4")
          );
        },
      },
    ],
  },
  5: {
    title: "Таблицы",
    theory: `
              <h3>Создание таблиц</h3>
              <p>Основные элементы таблицы:</p>
              <ul>
                  <li>&lt;table&gt; - контейнер таблицы</li>
                  <li>&lt;tr&gt; - строка таблицы</li>
                  <li>&lt;td&gt; - ячейка таблицы</li>
                  <li>&lt;th&gt; - заголовок столбца/строки</li>
              </ul>
  
              <div class="example-block">
                  <h5>Пример:</h5>
                  <pre><code>&lt;table&gt;
      &lt;tr&gt;
          &lt;th&gt;Заголовок 1&lt;/th&gt;
          &lt;th&gt;Заголовок 2&lt;/th&gt;
      &lt;/tr&gt;
      &lt;tr&gt;
          &lt;td&gt;Данные 1&lt;/td&gt;
          &lt;td&gt;Данные 2&lt;/td&gt;
      &lt;/tr&gt;
  &lt;/table&gt;</code></pre>
              </div>
          `,
    tasks: [
      {
        id: 1,
        title: "Простая таблица",
        description: "Создайте таблицу 2x2 с именами и возрастом",
        requiredTags: ["table", "tr", "th", "td"],
        minCount: 4,
        correctAnswer: `<table>
    <tr>
        <th>Имя</th>
        <th>Возраст</th>
    </tr>
    <tr>
        <td>Иван</td>
        <td>25</td>
    </tr>
</table>`,
        hints: [
          "Начните с тега table",
          "Используйте th для заголовков",
          "Используйте td для данных",
        ],
        test: (inputValue) => {
          const hasTable = /<table[^>]*>[\s\S]*<\/table>/i.test(inputValue);
          const trCount = (inputValue.match(/<tr[^>]*>/gi) || []).length;
          const thCount = (inputValue.match(/<th[^>]*>/gi) || []).length;
          const tdCount = (inputValue.match(/<td[^>]*>/gi) || []).length;

          return hasTable && trCount >= 2 && thCount >= 2 && tdCount >= 2;
        },
      },
      {
        id: 2,
        title: "Объединение ячеек",
        description: "Создайте ячейку, объединяющую два столбца",
        requiredTags: ["tr", "td"],
        correctAnswer: `<tr><td colspan="2">Объединенная ячейка</td></tr>`,
        requiredAttributes: { td: ["colspan"] },
        hints: [
          "Используйте атрибут colspan",
          "Значение атрибута - количество объединяемых столбцов",
          "Ячейка должна быть внутри tr",
        ],
        test: (inputValue) => {
          const hasTd = inputValue.includes("<td");

          const hasColspan = /<td[^>]*\bcolspan\b/.test(inputValue);

          const colspanValueMatch = inputValue.match(
            /<td[^>]*colspan=["'](\d+)["']/
          );
          const isColspanValid =
            colspanValueMatch && parseInt(colspanValueMatch[1]) > 1;

          const hasTr = inputValue.includes("<tr");

          return hasTd && hasColspan && isColspanValid && hasTr;
        },
      },
    ],
  },
  6: {
    title: "Формы и ввод данных",
    theory: `
              <h3>Создание форм</h3>
              <p>Формы используются для сбора данных от пользователя:</p>
              <pre><code>&lt;form action="/submit" method="post"&gt;
      &lt;input type="text" name="username"&gt;
      &lt;input type="submit" value="Отправить"&gt;
  &lt;/form&gt;</code></pre>
  
              <h4>Типы полей ввода:</h4>
              <ul>
                  <li>text - текстовое поле</li>
                  <li>password - поле для пароля</li>
                  <li>radio - переключатель</li>
                  <li>checkbox - флажок</li>
                  <li>submit - кнопка отправки</li>
              </ul>
          `,
    tasks: [
      {
        id: 1,
        title: "Форма входа",
        description: "Создайте форму с полями для логина и пароля",
        requiredTags: ["form", "input"],
        correctAnswer: `<form>
        <input type="text" name="login" placeholder="Логин">
        <input type="password" name="password" placeholder="Пароль">
        <input type="submit" value="Войти">
    </form>`,
        requiredAttributes: { input: ["type", "name"] },
        hints: [
          "Используйте тег form",
          "Добавьте поля input с разными type",
          "Не забудьте кнопку отправки",
        ],
        test: (inputValue) => {
          const hasForm = inputValue.includes("<form");

          const hasLoginInput =
            /<input[^>]*type=["']text["'][^>]*name=["']login["']/.test(
              inputValue
            );
          const hasPasswordInput =
            /<input[^>]*type=["']password["'][^>]*name=["']password["']/.test(
              inputValue
            );

          const hasSubmitButton =
            /<input[^>]*type=["']submit["']/.test(inputValue) ||
            /<button[^>]*type=["']submit["']/.test(inputValue);

          return (
            hasForm && hasLoginInput && hasPasswordInput && hasSubmitButton
          );
        },
      },
      {
        id: 2,
        title: "Переключатели",
        description: "Создайте группу переключателей для выбора пола",
        requiredTags: ["input", "label"],
        requiredAttributes: { input: ["type", "name", "value"] },
        correctAnswer: `<form>
        <input type="radio" name="gender" value="male" id="male">
        <label for="male">Мужской</label>
        <input type="radio" name="gender" value="female" id="female">
        <label for="female">Женский</label>
    </form>`,
        hints: [
          "Используйте type='radio'",
          "Одинаковое name для группировки",
          "Добавьте label для каждого переключателя",
        ],
        test: (inputValue) => {
          const hasMaleRadio =
            /<input[^>]*type=["']radio["'][^>]*name=["']gender["'][^>]*value=["']male["']/.test(
              inputValue
            );
          const hasFemaleRadio =
            /<input[^>]*type=["']radio["'][^>]*name=["']gender["'][^>]*value=["']female["']/.test(
              inputValue
            );

          const hasSameName = /<input[^>]*name=["']gender["']/.test(inputValue);

          return hasMaleRadio && hasFemaleRadio && hasSameName;
        },
      },
    ],
  },
  7: {
    title: "Семантические элементы HTML5",
    theory: `
              <h3>Семантическая структура</h3>
              <p>HTML5 ввел новые семантические элементы для лучшей структуризации страницы:</p>
              
              <div class="example-block">
                  <pre><code>&lt;header&gt; - шапка сайта/раздела
  &lt;nav&gt; - навигация
  &lt;main&gt; - основное содержимое
  &lt;article&gt; - независимая статья
  &lt;section&gt; - раздел контента
  &lt;aside&gt; - боковая панель
  &lt;footer&gt; - подвал сайта/раздела</code></pre>
              </div>
          `,
    tasks: [
      {
        id: 1,
        title: "Структура сайта",
        description: "Создайте базовую семантическую структуру страницы",
        requiredTags: ["header", "nav", "main", "article", "footer"], // Обязательные теги
        hints: [
          "Начните с header",
          "Используйте nav для меню",
          "main содержит основной контент",
        ],
        correctAnswer: `<header>
        <nav>
            <ul>
                <li><a href="#">Главная</a></li>
                <li><a href="#">О нас</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <article>
            <h1>Заголовок статьи</h1>
            <p>Текст статьи</p>
        </article>
    </main>
    <footer>
        <p>© 2024 Мой сайт</p>
    </footer>`,
        test: (inputValue) => {
          const hasHeader =
            inputValue.includes("<header>") && inputValue.includes("</header>");
          const hasNav =
            inputValue.includes("<nav>") && inputValue.includes("</nav>");
          const hasMain =
            inputValue.includes("<main>") && inputValue.includes("</main>");
          const hasArticle =
            inputValue.includes("<article>") &&
            inputValue.includes("</article>");
          const hasFooter =
            inputValue.includes("<footer>") && inputValue.includes("</footer>");

          return hasHeader && hasNav && hasMain && hasArticle && hasFooter;
        },
      },
    ],
  },
  8: {
    title: "Метаданные и SEO",
    theory: `
              <h3>Метатеги и SEO</h3>
              <p>Метатеги помогают поисковым системам понять содержимое страницы:</p>
              
              <div class="example-block">
                  <pre><code>&lt;meta charset="UTF-8"&gt;
  &lt;meta name="description" content="Описание страницы"&gt;
  &lt;meta name="keywords" content="ключевые, слова"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></pre>
              </div>
          `,
    tasks: [
      {
        id: 1,
        title: "Добавление метатегов",
        description: "Добавьте необходимые метатеги для SEO",
        requiredTags: ["meta"], // Обязательные теги
        requiredAttributes: { meta: ["charset", "name", "content"] }, // Обязательные атрибуты
        hints: [
          "Все метатеги размещаются в head",
          "Не забудьте viewport для мобильных устройств",
          "Добавьте осмысленное описание",
        ],
        correctAnswer: `<head>
        <meta charset="UTF-8">
        <meta name="description" content="Мой первый сайт">
        <meta name="keywords" content="html, веб-разработка">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Моя страница</title>
    </head>`,
        test: (inputValue) => {
          const hasMetaCharset = /<meta\s+charset="[^"]+">/.test(inputValue);

          const hasMetaDescription =
            /<meta\s+name="description"\s+content="[^"]+">/.test(inputValue);

          const hasMetaViewport =
            /<meta\s+name="viewport"\s+content="[^"]+">/.test(inputValue);

          const insideHead = /<head>[\s\S]*<\/head>/.test(inputValue);

          return (
            hasMetaCharset &&
            hasMetaDescription &&
            hasMetaViewport &&
            insideHead
          );
        },
      },
    ],
  },
  9: {
    title: "Работа с формами (расширенный)",
    theory: `
              <h3>Продвинутые элементы форм</h3>
              <p>HTML5 добавил новые типы полей ввода и атрибуты:</p>
              
              <div class="example-block">
                  <pre><code>&lt;input type="email"&gt;
  &lt;input type="date"&gt;
  &lt;input type="number"&gt;
  &lt;input type="range"&gt;
  &lt;input type="color"&gt;
  
  &lt;!-- Атрибуты валидации --&gt;
  required
  pattern
  min/max
  minlength/maxlength</code></pre>
              </div>
          `,
    tasks: [
      {
        id: 1,
        title: "Форма регистрации",
        description: "Создайте форму регистрации с валидацией",
        requiredTags: ["form", "input"],
        correctAnswer: `<form>
        <input type="email" required placeholder="Email">
        <input type="password" minlength="8" required placeholder="Пароль">
        <input type="tel" pattern="[0-9]{10}" placeholder="Телефон">
        <input type="submit" value="Регистрация">
    </form>`,
        requiredAttributes: { input: ["type", "required", "minlength"] },
        hints: [
          "Используйте type='email' для почты",
          "Добавьте минимальную длину пароля",
          "Используйте pattern для телефона",
        ],
        test: (inputValue) => {
          const v = (inputValue || "").replace(/\s+/g, " ").trim();

          const hasForm = /<form\b[^>]*>[\s\S]*<\/form>/i.test(v);

          const hasEmail =
            /<input\b[^>]*\btype=["']email["'][^>]*\brequired\b[^>]*>/i.test(v);

          const passMatch = v.match(/<input\b[^>]*\btype=["']password["'][^>]*>/i);
          const hasPassword = !!passMatch && /\brequired\b/i.test(passMatch[0]);
          const minMatch = passMatch && passMatch[0].match(/\bminlength=["'](\d+)["']/i);
          const hasMinLength = !!minMatch && parseInt(minMatch[1], 10) >= 8;

          const hasTel =
            /<input\b[^>]*\btype=["']tel["'][^>]*\bpattern=["'][^"']+["'][^>]*>/i.test(v);

          const hasSubmit =
            /<input\b[^>]*\btype=["']submit["'][^>]*\bvalue=["']Регистрация["'][^>]*>/i.test(v);

          return hasForm && hasEmail && hasPassword && hasMinLength && hasTel && hasSubmit;
        },
      },
    ],
  },
  10: {
    title: "Доступность и ARIA",
    theory: `
              <h3>Доступность веб-страниц</h3>
              <p>ARIA (Accessible Rich Internet Applications) помогает сделать веб-страницы доступными для всех пользователей:</p>
              
              <div class="example-block">
                  <pre><code>&lt;button aria-label="Закрыть"&gt;×&lt;/button&gt;
  &lt;div role="alert"&gt;Важное сообщение&lt;/div&gt;
  &lt;input aria-required="true"&gt;</code></pre>
              </div>
          `,
    tasks: [
      {
        id: 1,
        title: "Доступная навигация",
        description: "Создайте доступное меню навигации",
        requiredTags: ["nav", "ul", "li", "a"],
        correctAnswer: `<nav aria-label="Главное меню">
        <ul role="menubar">
            <li role="menuitem"><a href="#" aria-current="page">Главная</a></li>
            <li role="menuitem"><a href="#">О нас</a></li>
        </ul>
    </nav>`,
        requiredAttributes: { nav: ["aria-label"], a: ["aria-current"] },
        hints: [
          "Используйте aria-label для nav",
          "Добавьте роли для элементов меню li",
          "Отметьте текущую страницу",
        ],
        test: (inputValue) => {
          const v = (inputValue || "").trim();

          const hasNav = /<nav\b[^>]*\baria-label=["'][^"']+["'][^>]*>/i.test(v);

          const hasUl = /<ul\b[^>]*>[\s\S]*<\/ul>/i.test(v);

          const hasLi = /<li\b[^>]*\brole=["']menuitem["'][^>]*>[\s\S]*<\/li>/i.test(v);

          const hasA = /<a\b[^>]*\baria-current=["'][^"']+["'][^>]*>/i.test(v);

          return hasNav && hasUl && hasLi && hasA;
        },
      },
    ],
  },
};