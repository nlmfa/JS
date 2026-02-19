let notes = [];

const form = document.getElementById('noteForm');
const input = document.getElementById('noteInput');
const errorDiv = document.getElementById('errorMessage');
const list = document.getElementById('notesList');

// Функция перерисовки списка
function renderNotes() {
    list.innerHTML = '';
    notes.forEach(note => {
        const li = document.createElement('li');
        li.className = 'note-item';
        li.innerHTML = `
            <span>${note.text}</span>
            <button class="delete-btn" data-id="${note.id}">Удалить</button>
        `;
        list.appendChild(li);
    });

    // Навешиваем обработчики на кнопки удаления
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = Number(e.target.getAttribute('data-id'));
            notes = notes.filter(note => note.id !== id);
            renderNotes();
        });
    });
}

// Обработка отправки формы
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = input.value.trim();

    // Валидация
    if (text === '') {
        errorDiv.textContent = 'Заметка не может быть пустой.';
        return;
    }
    if (text.length < 3) {
        errorDiv.textContent = 'Минимальная длина — 3 символа.';
        return;
    }

    errorDiv.textContent = '';

    // Создание новой заметки
    const newNote = {
        id: Date.now(),
        text: text
    };

    notes.push(newNote);
    input.value = '';
    renderNotes();
});