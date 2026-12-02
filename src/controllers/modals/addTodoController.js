import { ModalControllerBase } from "./modalControllerBase.js";
import { AddTodoView } from "src/views/modals/addTodoView.js";
import { ProjectsModel } from "src/models/projectsModel.js";

class AddTodoController extends ModalControllerBase {
    static dependencies = [AddTodoView, ProjectsModel];

    /** @type{ProjectsModel} */
    #projectsModel;

    /**
     * 
     * @param {AddTodoView} addTodoView 
     */
    constructor(projectId, projectIdTitleMap, addTodoView, projectsModel) {
        super();
        this.view = addTodoView;
        this.#projectsModel = projectsModel;

        this.view.setViewData(projectId, projectIdTitleMap);
    }
}

export { AddTodoController }
