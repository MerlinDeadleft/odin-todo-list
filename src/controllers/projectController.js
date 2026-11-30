import { ControllerBase } from "./controllerBase.js";
import { ProjectView } from "src/views/projectView.js";
import { ProjectsModel, Project } from "src/models/projectsModel.js";

class ProjectController extends ControllerBase {
    static dependencies = [ProjectView, ProjectsModel];

    /** @type{ProjectsModel} */
    #projectsModel;

    /** @type{Project} */
    #currentProject;

    /**
     * @param {ProjectView} projectView
     */
    constructor(projectId, projectView, projectsModel) {
        super();
        this.view = projectView;
        this.#projectsModel = projectsModel;

        this.#currentProject = this.#projectsModel.getProjectById(projectId);
        this.view.setViewData(this.#currentProject);
        this.view.onProjectSettingsClicked.addEventListener(() => this.#handleOnProjectSettingsClicked())
    }

    #handleOnProjectSettingsClicked() {
    }
}

export { ProjectController }
