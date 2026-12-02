import { ViewBase } from "src/views/viewBase.js";
import { EventDispatcher } from "src/core/eventDispatcher.js";
import { ButtonTypes, Priority } from "src/utils/enums.js";

class AddTodoView extends ViewBase {
    onAddTodo = new EventDispatcher();

    /** @type{string} */
    #projectId;
    /** @type{{id:string, title:string}[]} */
    #projectIdTitleMap;

    /**
     * 
     * @param {string} projectId 
     * @param {{id:string, title:string}[]} projectIdTitleMap 
     */
    setViewData(projectId, projectIdTitleMap) {
        if(projectId) {
            this.#projectId = projectId;
        }

        this.#projectIdTitleMap = projectIdTitleMap;
    }

    render() {
        const container = document.createElement("div");

        const title = document.createElement("h2");
        title.textContent = "Add To-Do Item";
        title.classList.add("modal-title");
        container.appendChild(title);

        const form = this.#renderForm();
        container.appendChild(form);

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("form-button-container");
        container.appendChild(buttonContainer);

        const addButton = document.createElement("button");
        addButton.setAttribute("form", form.id);
        addButton.textContent = "Add To-Do";
        addButton.classList.add("modal-button-confirm");
        buttonContainer.appendChild(addButton);

        const cancelButton = document.createElement("button");
        cancelButton.setAttribute("type", "button");
        cancelButton.textContent = "Cancel";
        cancelButton.dataset.buttonType = ButtonTypes.CANCEL_BUTTON;
        cancelButton.classList.add("modal-button-cancel");
        buttonContainer.appendChild(cancelButton);

        this.#bindEvents(form);

        return container;
    }

    #renderForm() {
        const form = document.createElement("form");
        form.setAttribute("method", "dialog");
        form.id = "project-settings-form";

        const projectIdLabel = document.createElement("label");
        projectIdLabel.setAttribute("for", "project-id");
        projectIdLabel.textContent = "Project:";
        form.appendChild(projectIdLabel);

        const projectIdSelect = this.#renderProjectDropdown();
        form.appendChild(projectIdSelect);

        const todoTitleLabel = document.createElement("label");
        todoTitleLabel.setAttribute("for", "todo-title");
        todoTitleLabel.textContent = "To-Do Name:";
        form.appendChild(todoTitleLabel);

        const todoTitleInput = document.createElement("input");
        todoTitleInput.setAttribute("type", "text");
        todoTitleInput.setAttribute("name", "todo-title");
        todoTitleInput.setAttribute("required", "");
        todoTitleInput.id = "todo-title";
        form.appendChild(todoTitleInput);

        const todoDescriptionLabel = document.createElement("label");
        todoDescriptionLabel.setAttribute("for", "todo-description");
        todoDescriptionLabel.textContent = "Description";
        form.appendChild(todoDescriptionLabel);

        const todoDescriptionInput = document.createElement("textarea");
        todoDescriptionInput.setAttribute("type", "text");
        todoDescriptionInput.setAttribute("name", "todo-description");
        todoDescriptionInput.setAttribute("rows", "4");
        todoDescriptionInput.setAttribute("cols", "30");
        todoDescriptionInput.style.minWidth = "237px";
        todoDescriptionInput.style.minHeight = "62px";
        todoDescriptionInput.style.maxWidth = "75vw";
        todoDescriptionInput.style.maxHeight = "50vh";
        todoDescriptionInput.id = "todo-description";
        form.appendChild(todoDescriptionInput);

        const dueDateLabel = document.createElement("label");
        dueDateLabel.setAttribute("for", "due-date");
        dueDateLabel.textContent = "Due Date:";
        form.appendChild(dueDateLabel);

        const dueDateInput = document.createElement("input");
        dueDateInput.setAttribute("type", "date");
        dueDateInput.setAttribute("name", "due-date");
        dueDateInput.id = "due-date";
        form.appendChild(dueDateInput);

        const priorityLabel = document.createElement("label");
        priorityLabel.setAttribute("for", "priority");
        priorityLabel.textContent = "Priority";
        form.appendChild(priorityLabel);

        const prioritySelect = this.#renderPriorityDropdown();
        form.appendChild(prioritySelect);

        return form;
    }

    #renderProjectDropdown() {
        const select = document.createElement("select");
        select.id = "project-id";
        select.name = "project-id";
        select.setAttribute("required", "");

        const defaultOption = document.createElement("option");
        defaultOption.setAttribute("disabled", "");
        defaultOption.value = "";
        defaultOption.textContent = "Please Select Project";
        defaultOption.hidden = true;
        if(!this.#projectId) {
            defaultOption.setAttribute("selected", "");
        }
        select.appendChild(defaultOption);

        this.#projectIdTitleMap.forEach(({ id, title }) => {
            const option = document.createElement("option");
            option.value = id;
            option.textContent = title;
            select.appendChild(option);
        });

        return select;
    }

    #renderPriorityDropdown() {
        const select = document.createElement("select");
        select.id = "priority";
        select.name = "priority";

        Object.entries(Priority).forEach(([key, value]) => {
            const option = document.createElement("option");
            option.value = key;
            option.textContent = value;
            if(key == "NORMAL") {
                option.setAttribute("selected", "");
            }
            select.appendChild(option);
        });

        return select;
    }

    #bindEvents(form) {
        form.addEventListener("submit", submitEvent => this.#handleOnAddTodoFormSubmit(submitEvent, form.id));
    }

    /** @param {SubmitEvent} submitEvent  */
    #handleOnAddTodoFormSubmit(submitEvent, formId) {
        if(submitEvent.target.id !== formId) return;
        submitEvent.preventDefault();

        const formData = new FormData(submitEvent.target);

        this.onAddTodo.dispatchEvent();
    }
}

export { AddTodoView }
