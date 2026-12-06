# Simple Todo App

## Project Description

The Simple Todo App is an interactive task management application that allows users to organize and manage their daily tasks. Users can create tasks, assign optional due dates, mark tasks as completed, and delete tasks they no longer need.

The application uses Object-Oriented Programming (OOP) principles to organize JavaScript code into reusable, loosely coupled classes, improving readability, maintainability, and scalability.

## Functionality

- Add new tasks using a popup form.
- Assign optional due dates.
- Mark tasks as completed or incomplete.
- Delete unwanted tasks.
- Dynamically display the number of completed tasks and the total number of tasks.
- Validate form inputs and display error messages.
- Disable the submit button when form inputs are invalid.
- Automatically reset the form after successful submission.
- Close the popup using the close button, Escape key, or overlay.
- Generate unique IDs for newly created tasks.

## Object-Oriented Architecture

The application is organized into six reusable JavaScript classes:

- **Todo:** Creates and manages individual to-do items.
- **FormValidator:** Handles form validation and error messages.
- **Section:** Renders and inserts elements into the DOM.
- **Popup:** Manages generic popup opening and closing functionality.
- **PopupWithForm:** Extends Popup to collect form input values and handle submissions.
- **TodoCounter:** Tracks and displays completed and total to-do items.

## Technologies and Techniques

- HTML5
- CSS3
- JavaScript (ES6+)
- Object-Oriented Programming
- Encapsulation
- Inheritance
- Polymorphism
- Loose coupling
- Dependency injection
- BEM methodology
- DOM manipulation
- JavaScript modules
- Event listeners
- Form validation
- UUID library

## How to Use

1. Click the + Add Todo button.
2. Enter the name of your task.
3. Select an optional due date.
4. Click Create to add the task to the list.
5. Select the checkbox to mark a task as completed.
6. Click the delete button to remove a task.
7. View the counter to track your progress.

## Deployment

[View the Simple Todo App on GitHub Pages](https://bdmcclendon67.github.io/se_project_todo-app/)