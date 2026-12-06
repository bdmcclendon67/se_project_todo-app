import { initialTodos, validationConfig } from "../utils/constants.js";
import Todo from "../components/Todo.js";
import FormValidator from "../components/FormValidator.js";
import Section from "../components/Section.js";
import PopupWithForm from "../components/PopupWithForm.js";
import TodoCounter from "../components/Todocounter.js";
import { v4 as uuidv4 } from "https://jspm.dev/uuid";

const addTodoButton = document.querySelector(".button_action_add");
const addTodoForm = document.querySelector("#add-todo-form");

const formValidator = new FormValidator(validationConfig, addTodoForm);

formValidator.enableValidation();

const todoCounter = new TodoCounter(initialTodos, ".counter__text");

const generateTodo = (data) => {
  const todo = new Todo(data, "#todo-template");
  const todoElement = todo.getView();

  const checkbox = todoElement.querySelector(".todo__completed");
  const deleteButton = todoElement.querySelector(".todo__delete-btn");

  checkbox.addEventListener("change", () => {
    todoCounter.updateCompleted(checkbox.checked);
  });

  deleteButton.addEventListener("click", () => {
    if (checkbox.checked) {
      todoCounter.updateCompleted(false);
    }

    todoCounter.updateTotal(false);
  });

  return todoElement;
};

const renderTodo = (item) => {
  const todoElement = generateTodo(item);
  todoSection.addItem(todoElement);
};

const todoSection = new Section({
  items: initialTodos,
  renderer: renderTodo,
  containerSelector: ".todos__list",
});

const addTodoPopup = new PopupWithForm("#add-todo-popup", (inputValues) => {
  const { name, date: dateInput } = inputValues;

  let date = null;

  if (dateInput) {
    date = new Date(dateInput);
    date.setMinutes(date.getMinutes() + date.getTimezoneOffset());
  }

  const values = {
    id: uuidv4(),
    name,
    completed: false,
    date,
  };

  renderTodo(values);
  todoCounter.updateTotal(true);

  formValidator.resetValidation();
  addTodoPopup.close();
});

addTodoPopup.setEventListeners();

addTodoButton.addEventListener("click", () => {
  addTodoPopup.open();
});

todoSection.renderItems();
