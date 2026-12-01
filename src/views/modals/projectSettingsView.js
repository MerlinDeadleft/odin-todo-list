import "src/css/modalBase.css";
import { EventDispatcher } from "src/core/eventDispatcher.js";
import { ViewBase } from "../viewBase.js";
import { ButtonTypes } from "src/utils/enums.js";

class ProjectSettingsView extends ViewBase {
    onSaveProjectSettings = new EventDispatcher();

    #projectTitle;

    setViewData(projectTitle) {
        this.#projectTitle = projectTitle;
    }

    render() {
        const container = document.createElement("div");

        const title = document.createElement("h2");
        title.textContent = "Project Settings";
        title.classList.add("modal-title");
        container.appendChild(title);

        const form = this.#renderForm();
        container.appendChild(form);

        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("form-button-container");
        container.appendChild(buttonContainer);

        const saveButton = document.createElement("button");
        saveButton.setAttribute("form", form.id);
        saveButton.textContent = "Save Changes";
        saveButton.classList.add("modal-button-confirm");
        buttonContainer.appendChild(saveButton);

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

        const projectNameLabel = document.createElement("label");
        projectNameLabel.setAttribute("for", "project-title");
        projectNameLabel.textContent = "Project Name:";
        form.appendChild(projectNameLabel);

        const projectNameInput = document.createElement("input");
        projectNameInput.setAttribute("type", "text");
        projectNameInput.setAttribute("name", "project-title");
        projectNameInput.setAttribute("required", "");
        projectNameInput.id = "project-title";
        projectNameInput.value = this.#projectTitle;
        form.appendChild(projectNameInput);

        return form;
    }

    #bindEvents(form) {
        form.addEventListener("submit", submitEvent => this.#handleOnAddProjectFormSubmit(submitEvent, form.id));
    }

    /** @param {SubmitEvent} submitEvent  */
    #handleOnAddProjectFormSubmit(submitEvent, formId) {
        if(submitEvent.target.id !== formId) return;
        submitEvent.preventDefault();

        const formData = new FormData(submitEvent.target);
        this.#projectTitle = formData.get("project-title");

        this.onSaveProjectSettings.dispatchEvent(this.#projectTitle);
    }
}

export { ProjectSettingsView }
