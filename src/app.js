const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const clearBtn = document.getElementById("clear-btn");
const statusText = document.getElementById("status");

function updateStatus() {
  const total = list.children.length;
  const done = list.querySelectorAll(".task-item.done").length;

  if (total === 0) {
    statusText.textContent = "No tasks yet.";
    return;
  }

  statusText.textContent = `${done}/${total} completed`;
}

function createTaskItem(text) {
  const item = document.createElement("li");
  item.className = "task-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.setAttribute("aria-label", "Mark task as completed");

  const label = document.createElement("span");
  label.className = "task-text";
  label.textContent = text;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove";
  removeBtn.textContent = "Delete";

  checkbox.addEventListener("change", () => {
    item.classList.toggle("done", checkbox.checked);
    updateStatus();
  });

  removeBtn.addEventListener("click", () => {
    item.remove();
    updateStatus();
  });

  item.append(checkbox, label, removeBtn);
  return item;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (!value) {
    return;
  }

  list.append(createTaskItem(value));
  form.reset();
  input.focus();
  updateStatus();
});

clearBtn.addEventListener("click", () => {
  list.innerHTML = "";
  updateStatus();
});

updateStatus();

// bumaa
// undrah