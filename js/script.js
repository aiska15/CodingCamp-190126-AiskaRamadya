let todos = JSON.parse(localStorage.getItem('aiska_vibes')) || [];

const todoInput = document.getElementById('todoInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const taskGrid = document.getElementById('taskGrid');
const filterInput = document.getElementById('filterInput');
const noTaskMsg = document.getElementById('noTaskMsg');

function renderTodos(data = todos) {
    taskGrid.innerHTML = '';
    noTaskMsg.style.display = data.length === 0 ? 'block' : 'none';

    data.forEach((item, index) => {
        const card = `
            <div class="task-card">
                <div class="task-info">
                    <h4>${item.task}</h4>
                    <p>📅 ${item.date} • ${item.status}</p>
                </div>
                <button onclick="deleteTask(${index})" class="delete-btn">Delete</button>
            </div>
        `;
        taskGrid.innerHTML += card;
    });
    localStorage.setItem('aiska_vibes', JSON.stringify(todos));
}

addBtn.addEventListener('click', () => {
    const task = todoInput.value.trim();
    const date = dateInput.value;
    if (!task || !date) return alert("Isi semua dulu ya! ✨");
    
    todos.push({ task, date, status: 'Pending' });
    todoInput.value = ''; dateInput.value = '';
    renderTodos();
});

filterInput.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    const filtered = todos.filter(t => t.task.toLowerCase().includes(val));
    renderTodos(filtered);
});

function deleteTask(index) {
    todos.splice(index, 1);
    renderTodos();
}

document.getElementById('deleteAllBtn').onclick = () => {
    if(confirm("Hapus semua?")) { todos = []; renderTodos(); }
};

renderTodos();