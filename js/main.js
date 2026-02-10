import { cssLessons } from "../lessons/cssLessons.js";
import { htmlLessons } from "../lessons/htmlLessons.js";
import { jsLessons } from "../lessons/jsLessons.js";

const state = {
  currentSection: "html",
  currentLesson: null,
  currentLessonId: null,
  lessons: {
    html: htmlLessons,
    css: cssLessons,
    js: jsLessons,
  },
};

function initializeAchievements() {
  const achievements = {
    firstTask: {
      id: "firstTask",
      title: "Первые шаги",
      description: "Выполните свою первую задачу",
      icon: "🎯",
      earned: false,
    },
    fastLearner: {
      id: "fastLearner",
      title: "Быстрый старт",
      description: "Выполните 5 задач за день",
      icon: "⚡",
      earned: false,
    },
    htmlMaster: {
      id: "htmlMaster",
      title: "HTML мастер",
      description: "Завершите все HTML задачи",
      icon: "🏆",
      earned: false,
    },
    cssMaster: {
      id: "cssMaster",
      title: "CSS мастер",
      description: "Завершите все CSS задачи",
      icon: "🎨",
      earned: false,
    },
    jsMaster: {
      id: "jsMaster",
      title: "JavaScript мастер",
      description: "Завершите все JavaScript задачи",
      icon: "⚙️",
      earned: false,
    },
    streak: {
      id: "streak",
      title: "На волне",
      description: "Занимайтесь 7 дней подряд",
      icon: "🔥",
      earned: false,
    },
  };

  const saved = localStorage.getItem("achievements");
  if (saved) {
    const savedAchievements = JSON.parse(saved);
    for (let key in savedAchievements) {
      if (achievements[key]) {
        achievements[key].earned = savedAchievements[key].earned;
      }
    }
  }

  return achievements;
}

function checkAchievements(progress) {
  const achievements = initializeAchievements();

  if (Object.keys(progress).length > 0 && !achievements.firstTask.earned) {
    unlockAchievement("firstTask", achievements);
  }

  if (
    progress.html &&
    Object.keys(progress.html).length === Object.keys(htmlLessons).length
  ) {
    unlockAchievement("htmlMaster", achievements);
  }

  if (
    progress.css &&
    Object.keys(progress.css).length === Object.keys(cssLessons).length
  ) {
    unlockAchievement("cssMaster", achievements);
  }

  if (
    progress.js &&
    Object.keys(progress.js).length === Object.keys(jsLessons).length
  ) {
    unlockAchievement("jsMaster", achievements);
  }

  const today = new Date().toLocaleDateString();
  const tasksToday = Object.values(progress).flatMap((section) =>
    Object.values(section).flatMap((lesson) =>
      Object.values(lesson).filter(
        (task) => task.isCompleted && task.completionDate === today
      )
    )
  ).length;

  if (tasksToday >= 5 && !achievements.fastLearner.earned) {
    unlockAchievement("fastLearner", achievements);
  }

  const streak = getStreak();
  if (streak >= 7 && !achievements.streak.earned) {
    unlockAchievement("streak", achievements);
  }
}

function unlockAchievement(achievementId, achievements) {
  if (achievements[achievementId] && !achievements[achievementId].earned) {
    achievements[achievementId].earned = true;
    saveAchievements(achievements);
    showAchievementNotification(achievements[achievementId]);
  }
}

function saveAchievements(achievements) {
  localStorage.setItem("achievements", JSON.stringify(achievements));
}

function showAchievementNotification(achievement) {
  const notification = document.createElement("div");
  notification.className = "achievement-notification";
  notification.innerHTML = `
    <div class="achievement-icon">${achievement.icon}</div>
    <div class="achievement-info">
      <h3>${achievement.title}</h3>
      <p>${achievement.description}</p>
    </div>
  `;

  document.body.appendChild(notification);
  setTimeout(() => notification.remove(), 5000);
}

function getStreak() {
  const lastActivity = localStorage.getItem("lastActivityDate");
  const today = new Date().toLocaleDateString();

  if (!lastActivity) {
    localStorage.setItem("lastActivityDate", today);
    return 1;
  }

  const lastDate = new Date(lastActivity);
  const currentDate = new Date(today);
  const timeDiff = currentDate - lastDate;
  const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

  if (daysDiff === 1) {
    const streak = parseInt(localStorage.getItem("streak") || 0);
    localStorage.setItem("streak", streak + 1);
    localStorage.setItem("lastActivityDate", today);
    return streak + 1;
  } else if (daysDiff > 1) {
    localStorage.setItem("streak", 1);
    localStorage.setItem("lastActivityDate", today);
    return 1;
  }

  return parseInt(localStorage.getItem("streak") || 0);
}

function initialize() {
  const sectionButtons = document.querySelectorAll(".section-button");
  sectionButtons.forEach((button) => {
    button.onclick = () => {
      const section = button.dataset.section;
      sectionButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      switchSection(section);
    };
  });
  loadLessons("html");
  loadLesson("html", 1);
}

function switchSection(section) {
  state.currentSection = section;
  loadLessons(section);

  const firstLessonId = Object.keys(state.lessons[section])[0];
  if (firstLessonId) {
    loadLesson(section, firstLessonId);
  }

  updateLessonCompletionStatus(section);
}

function loadLessons(section) {
  const lessonsList = document.querySelector(".lessons-list");
  if (!lessonsList) return;

  lessonsList.innerHTML = "";
  const lessons = state.lessons[section];

  if (lessons) {
    Object.entries(lessons).forEach(([id, lesson]) => {
      const lessonElement = document.createElement("div");
      lessonElement.className = "lesson-item";
      lessonElement.dataset.lessonId = id;
      lessonElement.dataset.section = section;
      lessonElement.textContent = lesson.title;

      lessonElement.onclick = () => loadLesson(section, id);

      if (isLessonCompleted(section, id)) {
        lessonElement.classList.add("completed");
      }

      lessonsList.appendChild(lessonElement);
    });
  }

  updateLessonCompletionStatus(section);
}

function loadLesson(section, lessonId) {
  const lesson = state.lessons[section][lessonId];
  if (!lesson) return;

  const content = document.querySelector(".main-content");
  if (!content) return;

  document
    .querySelectorAll(".lesson-item")
    .forEach((item) => item.classList.remove("active"));

  const selectedLesson = document.querySelector(
    `.lesson-item[data-lesson-id="${lessonId}"]`
  );
  if (selectedLesson) selectedLesson.classList.add("active");

  let currentTaskIndex = 0;
  renderTask(lesson.tasks[currentTaskIndex]);

  function renderTask(task) {
    const content = document.querySelector(".main-content");
    content.innerHTML = `
      <div class="lesson-container">
        <h1 class="lesson-title">${lesson.title}</h1>
        <div class="lesson-sections">
          <div class="section theory-section">
            <h2 class="section-title">Теория</h2>
            <div class="theory-content">${lesson.theory}</div>
          </div>
          <div class="section practice-section">
            <h2 class="section-title">Практика</h2>
            <div class="task">
              <h3>${task.title}</h3>
              <p>${task.description}</p>
              <div class="code-editor">
                <textarea class="code-input">${
                  loadProgress(section, lessonId, task.id) ||
                  task.initialCode ||
                  ""
                }</textarea>
                <button class="run-code">▶ Запустить код</button>
              </div>
              <div class="view-answer-container">
                <button class="view-answer-btn" disabled>Подсмотреть ответ</button>
                <span class="timer-text">Можно будет подсмотреть ответ через <span class="countdown">5:00</span></span>
                <div class="correct-answer" style="display: none;" class='sucess'><code><pre class="correct-code"> </pre></pre></code></div>
              </div>
              <div class="hints"></div>
              <div class="result"></div>
              <iframe class="output-frame" style="width: 100%; height: 200px; border: 1px solid #ccc; background-color: white;"></iframe>
              <button class="next-task" style="display: none;">➡️ Следующее задание</button>
              <button class="go-to-next-section" style="display: none;">Перейти в следующий раздел</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const runCodeButton = content.querySelector(".run-code");
    const hintsContainer = content.querySelector(".hints");
    const resultContainer = content.querySelector(".result");
    const codeInput = content.querySelector(".code-input");
    const outputFrame = content.querySelector(".output-frame");
    const nextTaskButton = content.querySelector(".next-task");
    const goToNextSectionButton = content.querySelector(".go-to-next-section");
    const viewAnswerButton = content.querySelector(".view-answer-btn");
    const timerText = content.querySelector(".countdown");
    const correctAnswerContainer = content.querySelector(".correct-answer");
    const timerContainer = content.querySelector(".timer-text");
    const correctCode = content.querySelector(".correct-code");
    showHints(task, hintsContainer);

    if (loadProgress(section, lessonId, task.id)) {
      resultContainer.innerHTML =
        "<p class='success'>✅ Задание выполнено!</p>";
      nextTaskButton.style.display = "block";
    }

    runCodeButton.onclick = () => {
      let userCode = codeInput.value.trim();

      console.log(userCode);
      outputFrame.srcdoc = userCode;
      userCode = userCode.replace(
        "<video",
        '<video style="max-width: 100%; height: 200px; width: 100%;"'
      );
      outputFrame.srcdoc = userCode;
      if (task.test(userCode)) {
        resultContainer.innerHTML = "<p class='success'>✅ Верно!</p>";
        saveProgress(section, lessonId, task.id, true, userCode);
        nextTaskButton.style.display = "block";
      } else {
        resultContainer.innerHTML =
          "<p class='error'>❌ Ошибка! Попробуйте снова.</p>";
      }
    };
    console.log(task);
    nextTaskButton.onclick = () => {
      if (currentTaskIndex < lesson.tasks.length - 1) {
        currentTaskIndex++;
        renderTask(lesson.tasks[currentTaskIndex]);
      } else {
        alert("Вы завершили все задания в уроке!");
        markLessonCompleted(section, lessonId);
        nextLesson(section, lessonId);
      }
    };

    const startTime = Date.now();
    const unlockTime = startTime + 60 * 3 * 1000;

    let intervalId = setInterval(() => {
      const remainingTime = unlockTime - Date.now();
      const minutes = Math.floor(remainingTime / 60000);
      const seconds = Math.floor((remainingTime % 60000) / 1000);
      const timeString = `${String(minutes).padStart(2, "0")}:${String(
        seconds
      ).padStart(2, "0")}`;

      timerText.textContent = timeString;

      if (remainingTime <= 0) {
        viewAnswerButton.disabled = false;
        viewAnswerButton.style.cursor = "pointer";
        viewAnswerButton.style.opacity = 1;
        timerContainer.style.display = "none";
        clearInterval(intervalId);
      }
    }, 1000);

    viewAnswerButton.onclick = () => {
      correctAnswerContainer.style.display = "block";
      correctCode.textContent = task.correctAnswer;
    };
  }
}

function nextLesson(section, currentLessonId) {
  const lessonIds = Object.keys(state.lessons[section]);
  const currentLessonIndex = lessonIds.indexOf(currentLessonId.toString());
  const nextLessonId = lessonIds[currentLessonIndex + 1];

  if (nextLessonId) {
    loadLesson(section, nextLessonId);
  } else {
    if (section === "html") {
      switchSection("css");
    } else if (section === "css") {
      switchSection("js");
    } else {
      alert("Вы завершили все уроки!");
    }
  }
}

function showHints(task, hintsContainer) {
  hintsContainer.innerHTML = "";
  task.hints.forEach((hint, index) => {
    hintsContainer.innerHTML += `<p>💡 Подсказка ${index + 1}: ${hint}</p>`;
  });
}

function saveProgress(section, lessonId, taskId, isCompleted, userCode = "") {
  let progress = JSON.parse(localStorage.getItem("lessonProgress")) || {};

  if (!progress[section]) progress[section] = {};
  if (!progress[section][lessonId]) progress[section][lessonId] = {};

  progress[section][lessonId][taskId] = { isCompleted, userCode };
  localStorage.setItem("lessonProgress", JSON.stringify(progress));

  if (isLessonCompleted(section, lessonId)) {
    markLessonCompleted(section, lessonId);
  }
  checkAchievements(progress);
}

function loadProgress(section, lessonId, taskId) {
  let progress = JSON.parse(localStorage.getItem("lessonProgress")) || {};
  return progress[section]?.[lessonId]?.[taskId]?.userCode || "";
}

function isLessonCompleted(section, lessonId) {
  let lesson = state.lessons[section][lessonId];
  if (!lesson) return false;

  return lesson.tasks.every((task) => loadProgress(section, lessonId, task.id));
}

function markLessonCompleted(section, lessonId) {
  const lessonItem = document.querySelector(
    `.lesson-item[data-section="${section}"][data-lesson-id="${lessonId}"]`
  );
  if (lessonItem) {
    lessonItem.classList.add("completed");
  }
}

function updateLessonCompletionStatus(section) {
  const lessonsList = document.querySelector(".lessons-list");
  if (!lessonsList) return;

  const lessons = state.lessons[section];
  Object.entries(lessons).forEach(([id, lesson]) => {
    const lessonItem = document.querySelector(
      `.lesson-item[data-lesson-id="${id}"]`
    );
    if (lessonItem) {
      if (isLessonCompleted(section, id)) {
        lessonItem.classList.add("completed");
      } else {
        lessonItem.classList.remove("completed");
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initialize();
  initializeAchievements();
});

export { initialize, switchSection, loadLessons, loadLesson };
