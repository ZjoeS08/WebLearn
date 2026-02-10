// Загрузка прогресса из localStorage
function loadProgress() {
    const savedProgress = localStorage.getItem('courseProgress');
    return savedProgress ? JSON.parse(savedProgress) : {
        html: { completed: 0, tasks: {} },
        css: { completed: 0, tasks: {} },
        js: { completed: 0, tasks: {} }
    };
}

// Сохранение прогресса
function saveProgress(progress) {
    localStorage.setItem('courseProgress', JSON.stringify(progress));
    updateProgressUI(progress);
}

// Отметить задание как выполненное
function markTaskComplete(section, lessonId, taskId) {
    const progress = loadProgress();
    
    if (!progress[section].tasks[lessonId]) {
        progress[section].tasks[lessonId] = {};
    }
    progress[section].tasks[lessonId][taskId] = true;
    
    // Обновляем общий прогресс
    calculateSectionProgress(section, progress);
    saveProgress(progress);
}

// Подсчет прогресса секции
function calculateSectionProgress(section, progress) {
    const totalTasks = getTotalTasks(section);
    const completedTasks = getCompletedTasks(section, progress);
    progress[section].completed = Math.round((completedTasks / totalTasks) * 100);
}

// Получение общего количества заданий
function getTotalTasks(section) {
    let total = 0;
    const lessons = getLessons(section);
    for (const lesson of Object.values(lessons)) {
        total += lesson.tasks.length;
    }
    return total;
}

// Получение количества выполненных заданий
function getCompletedTasks(section, progress) {
    let completed = 0;
    Object.values(progress[section].tasks).forEach(lesson => {
        completed += Object.keys(lesson).length;
    });
    return completed;
}

// Получение уроков по секции
function getLessons(section) {
    switch(section) {
        case 'html': return htmlLessons;
        case 'css': return cssLessons;
        case 'js': return jsLessons;
    }
}

// Инициализация UI прогресса
function initializeProgressUI() {
    const sidebar = document.querySelector('.sidebar');
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container';
    
    ['html', 'css', 'js'].forEach(section => {
        const sectionProgress = createSectionProgress(section);
        progressContainer.appendChild(sectionProgress);
    });

    sidebar.insertBefore(progressContainer, sidebar.querySelector('.nav-menu'));
    updateProgressUI(loadProgress());
}

// Создание элемента прогресса для секции
function createSectionProgress(section) {
    const container = document.createElement('div');
    container.className = 'section-progress';
    
    container.innerHTML = `
        <div class="progress-header">
            <span class="section-name">${section.toUpperCase()}</span>
            <span class="progress-percentage" data-section="${section}">
                ${loadProgress()[section].completed}%
            </span>
        </div>
        <div class="progress-bar">
            <div class="progress-fill" data-section="${section}" 
                 style="width: ${loadProgress()[section].completed}%"></div>
        </div>
    `;
    
    return container;
}

// Обновление UI прогресса
function updateProgressUI(progress) {
    ['html', 'css', 'js'].forEach(section => {
        const percentage = progress[section].completed;
        const percentageEl = document.querySelector(`.progress-percentage[data-section="${section}"]`);
        const fillEl = document.querySelector(`.progress-fill[data-section="${section}"]`);
        
        if (percentageEl) percentageEl.textContent = `${percentage}%`;
        if (fillEl) fillEl.style.width = `${percentage}%`;
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', initializeProgressUI);

// Экспорт функций
export {
    markTaskComplete,
    loadProgress,
    saveProgress,
    updateProgressUI
}; 