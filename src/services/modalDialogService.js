import { EventDispatcher } from "src/core/eventDispatcher.js";
import { ModalFactory } from "src/factories/modalFactory.js";
import { ControllerBase } from "src/controllers/controllerBase.js";

class Modal {
    /** @type{HTMLDialogElement} */
    dialog;
    /** @type{ControllerBase} */
    controller;

    /** @type{EventDispatcher} */
    onCloseDialog = new EventDispatcher();

    constructor(dialog, controller) {
        this.dialog = dialog;
        this.controller = controller;

        this.dialog.addEventListener("close", () => this.#handleCloseDialog());
        this.controller.onClose.addEventListener(() => this.#handleCloseDialog());
    }

    close() {
        this.dialog.close();
    }

    #handleCloseDialog() {
        this.onCloseDialog.dispatchEvent();
    }
}

class ModalDialogService {
    static dependencies = [ModalFactory];

    /** @type{ModalFactory} */
    #modalFactory;

    constructor(modalFactory) {
        this.#modalFactory = modalFactory;
    }

    //TODO: better define Modal interface
    showModal(viewClass, closedBy, ...customData) {
        const modal = this.#modalFactory.createModal(viewClass, closedBy, customData);
        const main = document.querySelector("main");
        main.appendChild(modal.dialog);
        const removeOnCloseModal = modal.onCloseDialog.addEventListener(() => this.#handleCloseModal(modal, removeOnCloseModal));
        modal.dialog.showModal();

        return modal;
    }

    #handleCloseModal(modal, cleanUpFunction) {
        const main = document.querySelector("main");
        main.removeChild(modal.dialog);
        cleanUpFunction();
        modal = null;
    }
}

export { Modal, ModalDialogService }
