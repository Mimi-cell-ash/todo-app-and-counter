(() => {
  
  const countEl = document.querySelector("#count");
  let count = 0;

  const update = () => {
    countEl.textContent = count;
  };

  document.querySelector("#decrease").addEventListener("click", () => {
    count -= 1;
    update();
  });

  document.querySelector("#decreaseBy5").addEventListener("click", () => {
    count -= 5;
    update();
  });

  document.querySelector("#reset").addEventListener("click", () => {
    count = 0;
    update();
  });

  document.querySelector("#increase").addEventListener("click", () => {
    count += 1;
    update();
  });

  document.querySelector("#increaseBy5").addEventListener("click", () => {
    count += 5;
    update();
  });

  
  const todoList = document.querySelector("#todo-list");
  const emptyMessage = document.querySelector("#empty-message");
  const inputElement = document.querySelector("#todo-input");
  const addButton = document.querySelector("#add");
  const resetTodosButton = document.querySelector("#reset-todos");

  
  resetTodosButton.style.display = "none";

  addButton.addEventListener("click", () => {
    if (inputElement.value === "") return;

    emptyMessage.style.display = "none";
    resetTodosButton.style.display = "inline-block";

    const box = document.createElement("div");
    box.classList.add("todo-item");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const todoItem = document.createElement("p");
    todoItem.textContent = inputElement.value;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    let isEditing = false;
    let inputEdit;

    
    editButton.addEventListener("click", () => {
      if (!isEditing) {
        inputEdit = document.createElement("input");
        inputEdit.value = todoItem.textContent;

        box.replaceChild(inputEdit, todoItem);

        editButton.textContent = "Save";
        deleteButton.textContent = "Cancel";
        isEditing = true;
      } else {
        todoItem.textContent = inputEdit.value;
        box.replaceChild(todoItem, inputEdit);

        editButton.textContent = "Edit";
        deleteButton.textContent = "Delete";
        isEditing = false;
      }
    });

    
    deleteButton.addEventListener("click", () => {
      if (isEditing) {
        box.replaceChild(todoItem, inputEdit);
        editButton.textContent = "Edit";
        deleteButton.textContent = "Delete";
        isEditing = false;
        return;
      }

      box.remove();

      if (todoList.children.length === 0) {
        emptyMessage.style.display = "block";
        resetTodosButton.style.display = "none";
      }
    });

    
    checkbox.addEventListener("change", () => {
      todoItem.style.textDecoration = checkbox.checked ? "line-through" : "none";
    });

    box.append(checkbox, todoItem, editButton, deleteButton);
    todoList.append(box);

    inputElement.value = "";
  });

 
  resetTodosButton.addEventListener("click", () => {
    todoList.innerHTML = "";
    emptyMessage.style.display = "block";
    resetTodosButton.style.display = "none";
  });
})();
