const createInputElem = document.querySelector("#todo-form input");
const createBtnElem = document.querySelector("#todo-form button");
const todoListElem = document.querySelector("#todo-list");

const createTask = (e) => {
  e.preventDefault();

  const task = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.setAttribute("type", "checkbox");
  task.append(checkbox);

  checkbox.addEventListener("click", () => {
    if (checkbox.checked) {
      task.classList.add("completed");
      alert(`Задача ${name.innerText} успешно выполнена!`);
    } else {
      task.classList.remove("completed");
    }
  });

  const name = document.createElement("span");
  name.innerText = createInputElem.value;
  task.append(name);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "x";
  task.append(deleteBtn);

  deleteBtn.addEventListener("click", () => {
    if (task) {
      task.remove();
    }
  });

  todoListElem.append(task);
};

createBtnElem.addEventListener("click", createTask);
