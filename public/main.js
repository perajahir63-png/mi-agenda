document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");
  const loginSection = document.getElementById("login-section");
  const agendaSection = document.getElementById("agenda-section");
  const logoutBtn = document.getElementById("logout");
  const loginError = document.getElementById("login-error");
  const userEmailSpan = document.getElementById("user-email");

  const addTaskBtn = document.getElementById("add-task");
  const taskInput = document.getElementById("new-task");
  const taskList = document.getElementById("task-list");
  const filterButtons = document.querySelectorAll(".filter");

  let tasks = [];

  const ALLOWED_EMAIL = "insanos@vkz.com";

  loginBtn.onclick = () => {
    const email = emailInput.value.trim(); 
    const password = passwordInput.value.trim();

    if (!email || !password) {
      loginError.textContent = "Completa todos los campos. ";
      return;
    }

    if (email !== ALLOWED_EMAIL) {
      loginError.textContent = "Correo inválido. insanos@vkz.com.";
      return;
    }

    loginError.textContent = "";
    loginSection.classList.add("hidden");
    agendaSection.classList.remove("hidden");
    userEmailSpan.textContent = email;
  };

  logoutBtn.onclick = () => {
    loginSection.classList.remove("hidden");
    agendaSection.classList.add("hidden");
    emailInput.value = "";
    passwordInput.value = "";
    taskInput.value = "";
    taskList.innerHTML = "";
    tasks = [];
    renderTasks("all");
  };

  addTaskBtn.onclick = () => {
    const taskText = taskInput.value.trim();
    if (taskText) {
      tasks.push({ text: taskText, completed: false });
      taskInput.value = "";
      renderTasks(getCurrentFilter());
    }
  };

  filterButtons.forEach(btn => {
    btn.onclick = () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderTasks(btn.dataset.filter);
    };
  });

  function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task =>
      filter === "all" ? true : filter === "completed" ? task.completed : !task.completed
    );

    if (filteredTasks.length === 0) {
      taskList.innerHTML = `<p style="text-align:center; opacity:0.6">No hay tareas.</p>`;
      return;
    }

    filteredTasks.forEach((task, index) => {
      const taskDiv = document.createElement("div");
      taskDiv.className = "task";

      const textSpan = document.createElement("span");
      textSpan.className = "task-text";
      textSpan.textContent = task.text;

      const actionsDiv = document.createElement("div");
      actionsDiv.className = "task-actions";

      if (!task.completed) {
        const finishBtn = document.createElement("button");
        finishBtn.className = "finalizar";
        finishBtn.textContent = "✅ Finalizar";
        finishBtn.onclick = () => {
          tasks[index].completed = true;
          renderTasks(getCurrentFilter());
        };
        actionsDiv.appendChild(finishBtn);
      } else {
        const reopenBtn = document.createElement("button");
        reopenBtn.className = "reabrir";
        reopenBtn.textContent = "↪️ Reabrir";
        reopenBtn.onclick = () => {
          tasks[index].completed = false;
          renderTasks(getCurrentFilter());
        };
        actionsDiv.appendChild(reopenBtn);
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "eliminar";
      deleteBtn.textContent = "📮 Eliminar";
      deleteBtn.onclick = () => {
        tasks.splice(index, 1);
        renderTasks(getCurrentFilter());
      };
      actionsDiv.appendChild(deleteBtn);

      taskDiv.appendChild(textSpan);
      taskDiv.appendChild(actionsDiv);
      taskList.appendChild(taskDiv);
    });
  }

  function getCurrentFilter() {
    const active = document.querySelector(".filter.active");
    return active ? active.dataset.filter : "all";
  }
});

// CHAT GLOBAL (simulado)
const chatSection = document.getElementById("chat-section");
const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-message");
const sendBtn = document.getElementById("send-message");

let currentUser = ""; // guardamos el email del usuario

sendBtn.onclick = () => {
  const text = chatInput.value.trim();
  if (text) {
    addMessage(text, currentUser);
    chatInput.value = "";
  }
};

function addMessage(text, user) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("chat-message");

  if (user === ALLOWED_EMAIL) {
    msgDiv.classList.add("user");
    msgDiv.innerHTML = `<strong>${user}</strong><br>${text}`;
  } else {
    msgDiv.classList.add("other");
    msgDiv.innerHTML = `<strong>${user}</strong><br>${text}`;
  }

  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Mostrar chat al iniciar sesión
loginBtn.onclick = () => {
  const email = emailInput.value.trim();
  const pass = passwordInput.value.trim();

  if (!email || !pass) {
    loginError.textContent = "Completa todos los campos.";
    return;
  }

  if (email !== ALLOWED_EMAIL) {
    loginError.textContent = "Correo inválido. Solo se permite acceso a admin@empresa.com.";
    return;
  }

  loginError.textContent = "";
  loginSection.classList.add("hidden");
  agendaSection.classList.remove("hidden");
  chatSection.classList.remove("hidden"); // mostrar chat
  userEmailSpan.textContent = email;
  currentUser = email;
};

// Ocultar chat al cerrar sesión
logoutBtn.onclick = () => {
  loginSection.classList.remove("hidden");
  agendaSection.classList.add("hidden");
  chatSection.classList.add("hidden");
  emailInput.value = "";
  passwordInput.value = "";
  taskInput.value = "";
  taskList.innerHTML = "";
  chatMessages.innerHTML = "";
  tasks = [];
  currentUser = "";
  renderTasks("all");
};
