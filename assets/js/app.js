// === Datos iniciales ===
let tareas = [
    { id: 1, descripcion: "Comprar pan", completado: false },
    { id: 2, descripcion: "Estudiar JavaScript", completado: true },
    { id: 3, descripcion: "Hacer ejercicio", completado: false },
];

// === Referencias DOM ===
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");

// === Render principal ===
function renderTareas() {
    taskList.innerHTML = "";

    tareas.forEach((tarea) => {
        const li = document.createElement("li");
        li.classList.add("task-item");
        if (tarea.completado) li.classList.add("completed");

        li.innerHTML = `
            <span class="desc">${tarea.descripcion}</span>
            <div class="task-actions">
                <button class="action done" onclick="toggleCompletado(${tarea.id})">✔</button>
                <button class="action delete" onclick="eliminarTarea(${tarea.id})">✖</button>
            </div>
        `;

    taskList.appendChild(li);
  });

  actualizarResumen();
}

// === Función para agregar ===
function agregarTarea() {
  const descripcion = taskInput.value.trim();
  if (descripcion === "") return alert("Por favor, escribe una tarea.");

  const nuevaTarea = {
    id: Date.now(),
    descripcion,
    completado: false,
  };

  tareas.push(nuevaTarea);
  taskInput.value = "";
  renderTareas();
}

// === Función para eliminar ===
function eliminarTarea(id) {
  tareas = tareas.filter((tarea) => tarea.id !== id);
  renderTareas();
}

// === Cambiar estado completado ===
function toggleCompletado(id) {
  const tarea = tareas.find((t) => t.id === id);
  if (tarea) tarea.completado = !tarea.completado;
  renderTareas();
}

// === Actualizar resumen ===
function actualizarResumen() {
  totalTasks.textContent = tareas.length;
  completedTasks.textContent = tareas.filter((t) => t.completado).length;
}

// === Eventos ===
addBtn.addEventListener("click", agregarTarea);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") agregarTarea();
});

// === Inicialización ===
renderTareas();
