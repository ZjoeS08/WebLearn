// Загрузка использованных подсказок
function loadHintsUsed() {
    const saved = localStorage.getItem('hintsUsed');
    return saved ? JSON.parse(saved) : {};
}

// Показ подсказки
function showHint(lessonId, taskId, hintIndex, currentTask) {
    const hintsUsed = loadHintsUsed();
    const key = `${lessonId}-${taskId}`;
    
    if (!hintsUsed[key]) {
        hintsUsed[key] = [];
    }

    if (!hintsUsed[key].includes(hintIndex)) {
        hintsUsed[key].push(hintIndex);
        localStorage.setItem('hintsUsed', JSON.stringify(hintsUsed));
    }

    const hintElement = document.createElement('div');
    hintElement.className = 'hint-popup';
    hintElement.innerHTML = `
        <div class="hint-content">
            <div class="hint-header">
                <span class="hint-icon">💡</span>
                <span>Подсказка ${hintIndex + 1}</span>
            </div>
            <p>${currentTask.hints[hintIndex]}</p>
        </div>
    `;

    document.body.appendChild(hintElement);
    setTimeout(() => hintElement.classList.add('show'), 100);
}

export {
    loadHintsUsed,
    showHint
}; 