import { ControllerBase } from "src/controllers/controllerBase.js";
import { EventDispatcher } from "src/core/eventDispatcher.js";

class ModalControllerBase extends ControllerBase {
    /** @type{EventDispatcher} */
    onClose = new EventDispatcher();

    dispatchOnClose() {
        this.onClose.dispatchEvent();
    }
}

export { ModalControllerBase }
