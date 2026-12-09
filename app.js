const noteInput = document.getElementById('note-input');
const addBtn = document.getElementById('add-btn');
const notesList = document.getElementById('notes-list');
const searchInput = document.getElementById('search-input'); // НОВОЕ: поле поиска

// Загружаем заметки и конвертируем старый формат
let notes = JSON.parse(localStorage.getItem('notes')) || [];
notes = notes.map(n => typeof n === 'string' ? { text: n, important: false } : n);

function saveNotes() {
    try {
        localStorage.setItem('notes', JSON.stringify(notes));
    } catch (e) {
        alert("Ошибка сохранения: хранилище переполнено или недоступно.");
    }
}

// НОВАЯ ФУНКЦИЯ С ПОИСКОМ
function renderNotes() {
    notesList.innerHTML = '';
    const searchText = searchInput.value.toLowerCase(); // Получаем текст поиска

    notes.forEach((note, index) => {
        // Фильтр: если текст в поиске не совпадает, пропускаем заметку
        if (searchText && !note.text.toLowerCase().includes(searchText)) return;

        const li = document.createElement('li');
        
        // Звёздочка
        const starBtn = document.createElement('button');
        starBtn.textContent = note.important ? '★' : '☆';
        starBtn.style.marginRight = '10px';
        starBtn.onclick = () => {
            notes[index].important = !notes[index].important;
            saveNotes();
            renderNotes();
        };
        
        // Текст
        const span = document.createElement('span');
        span.textContent = note.text;
        if (note.important) span.style.fontWeight = 'bold';

        // Удаление
        const delBtn = document.createElement('button');
        delBtn.textContent = 'X';
        delBtn.onclick = () => {
            notes.splice(index, 1);
            saveNotes();
            renderNotes();
        };

        li.appendChild(starBtn);
        li.appendChild(span);
        li.appendChild(delBtn);
        notesList.appendChild(li);
    });
}

addBtn.addEventListener('click', () => {
    const text = noteInput.value.trim();
    
    if (!text) {
        alert("Ошибка: Заметка не может быть пустой!");
        return;
    }

    if (text.length > 500) {
        alert("Ошибка: Заметка слишком длинная (максимум 500 символов).");
        return;
    }

    notes.push({ text: text, important: false });
    saveNotes();
    renderNotes();
    noteInput.value = '';
});

noteInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});

// НОВОЕ: Слушатель для поля поиска (чтобы список обновлялся при вводе)
searchInput.addEventListener('input', renderNotes);
 
renderNotes();
function createButton(text, onClick) {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.onclick = onClick;
    return btn;
    function renderNotes() {
    notesList.innerHTML = '';
    
    if (notes.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.textContent = "Пока нет заметок. Добавьте первую!";
        emptyMsg.style.color = "#888";
        emptyMsg.style.fontStyle = "italic";
        notesList.appendChild(emptyMsg);
        return;
    }
    
    const searchText = searchInput.value.toLowerCase();
    
}
}