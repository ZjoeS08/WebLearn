// Инициализация достижений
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

// Проверка достижений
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

// Разблокировка достижения
function unlockAchievement(achievementId, achievements) {
  if (achievements[achievementId] && !achievements[achievementId].earned) {
    achievements[achievementId].earned = true;
    saveAchievements(achievements);
    showAchievementNotification(achievements[achievementId]);
  }
}

// Показ уведомления о достижении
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

// Сохранение достижений
function saveAchievements(achievements) {
  localStorage.setItem("achievements", JSON.stringify(achievements));
}

export {
  initializeAchievements,
  checkAchievements,
  unlockAchievement,
  showAchievementNotification,
  saveAchievements,
};
