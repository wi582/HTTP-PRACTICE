// Находим на странице элемент, куда будем выводить результат, по его ID
const resultDiv = document.getElementById("result");

// --- Функция для получения и отображения всех постов (GET) ---
async function getAllPosts() {
    // Сначала показываем пользователю, что идет загрузка
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>`;

    // try...catch нужен, чтобы поймать возможные ошибки (например, нет интернета)
    try {
        // Отправляем GET-запрос (по умолчанию fetch использует GET)
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        // Проверяем, всё ли хорошо с ответом (статус-код 200-299)
        if (!response.ok) {
            // Если статус нехороший (например, 404), выбрасываем ошибку
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Получаем тело ответа и преобразуем его из JSON в JavaScript-объект (массив постов)
        const posts = await response.json();

        // Начинаем формировать HTML для вывода
        let html = `<h2 class="text-2xl font-bold mb-4">Все посты (первые 10 из ${posts.length})</h2>`;

        // Берем только первые 10 постов, чтобы не загромождать страницу
        posts.slice(0, 10).forEach((post) => {
            // Для каждого поста добавляем блок с заголовком, текстом и id
            html += `
                <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h3 class="text-lg font-semibold mb-2">${post.title}</h3>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        UserID: ${post.userId} • PostID: ${post.id}
                    </div>
                </div>
            `;
        });

        // Вставляем готовый HTML в наш div на странице
        resultDiv.innerHTML = html;

    } catch (error) {
        // Если произошла ошибка в блоке try, показываем её
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${error.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверь консоль (F12) для деталей</p>
        `;
        console.error("Ошибка при загрузке постов:", error);
    }
}

// --- Функция для получения одного поста (GET с ID в URL) ---
async function getPost5() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Загрузка поста...</p>`;
    try {
        // Отправляем GET-запрос на конкретный пост /5
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/5");
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        
        const post = await response.json(); // Получаем один объект, а не массив

        // Формируем и выводим HTML для одного поста
        let html = `<h2 class="text-2xl font-bold mb-4">Пост №5</h2>`;
        html += `
            <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h3 class="text-lg font-semibold mb-2">${post.title}</h3>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    UserID: ${post.userId} • PostID: ${post.id}
                </div>
            </div>
        `;
        resultDiv.innerHTML = html;

    } catch (error) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${error.message}</p>`;
        console.error("Ошибка при загрузке поста:", error);
    }
}

// --- Функция для создания нового поста (POST) ---
async function createPost() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Создание поста...</p>`;
    try {
        // Отправляем POST-запрос
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // Указываем метод POST
            headers: {
                "Content-Type": "application/json" // Говорим серверу, что отправляем JSON
            },
            // Тело запроса. Превращаем JavaScript-объект в JSON-строку
            body: JSON.stringify({
                title: "Новый пост с моего сайта",
                body: "Этот пост был создан через JavaScript и fetch.",
                userId: 1
            })
        });

        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        
        const newPost = await response.json(); // Сервер должен вернуть созданный пост с новым id

        // Показываем результат
        let html = `<h2 class="text-2xl font-bold mb-4">Пост успешно создан! (ID: ${newPost.id})</h2>`;
        html += `
            <div class="p-5 border border-green-200 dark:border-green-700 rounded-lg bg-green-50 dark:bg-green-900/30">
                <h3 class="text-lg font-semibold mb-2">${newPost.title}</h3>
                <p class="text-gray-700 dark:text-gray-300">${newPost.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">UserID: ${newPost.userId}</div>
            </div>
        `;
        resultDiv.innerHTML = html;

    } catch (error) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${error.message}</p>`;
        console.error("Ошибка при создании поста:", error);
    }
}

// --- Функция для обновления поста (PATCH) ---
async function updatePost5() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Обновление поста...</p>`;
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/5", {
            method: "PATCH", // Используем метод PATCH
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Этот заголовок был обновлен через PATCH" // Меняем только заголовок
            })
        });

        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        
        const updatedPost = await response.json();

        let html = `<h2 class="text-2xl font-bold mb-4">Пост №5 обновлен (PATCH)</h2>`;
        html += `
            <div class="p-5 border border-yellow-200 dark:border-yellow-700 rounded-lg bg-yellow-50 dark:bg-yellow-900/30">
                <h3 class="text-lg font-semibold mb-2">${updatedPost.title}</h3>
                <p class="text-gray-700 dark:text-gray-300">${updatedPost.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">UserID: ${updatedPost.userId} • PostID: ${updatedPost.id}</div>
            </div>
        `;
        resultDiv.innerHTML = html;

    } catch (error) {
        resultDiv.innerHTML = `<p class="text-red-600 font-medium">Ошибка: ${error.message}</p>`;
        console.error("Ошибка при обновлении поста:", error);
    }
}

// --- Привязываем функции к кнопкам ---
// Ждем, пока вся страница (DOM) загрузится, чтобы точно найти кнопки по ID
document.addEventListener('DOMContentLoaded', function() {
    const getAllBtn = document.getElementById('getAllPostsBtn');
    const getPost5Btn = document.getElementById('getPost5Btn');
    const createBtn = document.getElementById('createPostBtn');
    const updateBtn = document.getElementById('updatePost5Btn');

    // Назначаем обработчики событий: при клике на кнопку выполняется функция
    if (getAllBtn) getAllBtn.addEventListener('click', getAllPosts);
    if (getPost5Btn) getPost5Btn.addEventListener('click', getPost5);
    if (createBtn) createBtn.addEventListener('click', createPost);
    if (updateBtn) updateBtn.addEventListener('click', updatePost5);
});