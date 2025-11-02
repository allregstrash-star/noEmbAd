// --- Получаем доступ ко всем элементам на странице, с которыми будем работать ---
const urlInput = document.getElementById('youtube-url');
const updateButton = document.getElementById('update-btn');
const playerIframe = document.getElementById('yt-player');
const statusMessage = document.getElementById('status-message');
const fullscreenButton = document.getElementById('fullscreen-btn');
const docElement = document.documentElement; // Получаем доступ ко всему HTML-документу

// --- Логика для кнопки "На весь экран" ---
fullscreenButton.addEventListener('click', () => {
    // Проверяем, не находимся ли мы уже в полноэкранном режиме
    if (!document.fullscreenElement) {
        // Если нет - запрашиваем его
        if (docElement.requestFullscreen) {
            docElement.requestFullscreen();
        } else if (docElement.webkitRequestFullscreen) { // Для Chrome, Safari, Edge
            docElement.webkitRequestFullscreen();
        }
    } else {
        // Если да - выходим из него
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
});

// --- Логика для работы плеера ---

// Динамически получаем origin (адрес сайта), чтобы код работал где угодно
const currentOrigin = window.location.origin;

/**
 * Функция для извлечения ID видео из любой ссылки YouTube
 * @param {string} url - Ссылка на видео
 * @returns {string|null} - ID видео или null
 */
function getYouTubeId(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

// Устанавливаем "эталонное" видео по умолчанию при загрузке страницы
playerIframe.src = `https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?origin=${currentOrigin}`;

/**
 * Функция, которая обновляет плеер на основе введенной ссылки
 */
function updatePlayer() {
    const url = urlInput.value.trim();
    if (!url) {
        statusMessage.textContent = 'Пожалуйста, вставьте ссылку.';
        return;
    }
    
    const videoId = getYouTubeId(url);
    if (videoId) {
        // Собираем "безопасную" ссылку с правильным origin
        const newSrc = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&origin=${currentOrigin}`;
        playerIframe.src = newSrc;
        statusMessage.textContent = `Загружено видео с ID: ${videoId}`;
        urlInput.value = ''; // Очищаем поле ввода для удобства
    } else {
        statusMessage.textContent = 'Ошибка: не удалось распознать ссылку YouTube!';
    }
}

// Назначаем действие на клик по кнопке "Показать"
updateButton.addEventListener('click', updatePlayer);

// Также позволяем нажимать Enter в поле ввода
urlInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        updatePlayer();
    }
});