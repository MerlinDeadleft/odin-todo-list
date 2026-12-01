import { ViewBase } from "src/views/viewBase.js";

class ControllerBase {
    /** @type{ViewBase} */
    view;

    cleanUp() {
        //implement function in childclass if needed
    }
}

export { ControllerBase }
