import { ProjectSettingsView } from "src/views/modals/projectSettingsView.js";
import { ModalControllerBase } from "./modalControllerBase.js";
import { ProjectsModel, Project } from "src/models/projectsModel.js";

class ProjectSettingsController extends ModalControllerBase {
    static dependencies = [ProjectSettingsView, ProjectsModel];

    /** @type{ProjectsModel} */
    #projectsModel;
    /** @type{Project} */
    #currentProject;

    /**
     * @param {ProjectSettingsView} projectSettingsView 
     */
    constructor(projectId, projectSettingsView, projectsModel) {
        super();

        this.view = projectSettingsView;
        this.#projectsModel = projectsModel;
        this.#currentProject = this.#projectsModel.getProjectById(projectId);

        this.view.setViewData(this.#currentProject.title);
        this.view.onSaveProjectSettings.addEventListener(projectTitle => this.#handleOnSaveProjectSettings(projectTitle));
    }

    /**
     * @param {Project} project 
     */
    #handleOnSaveProjectSettings(projectTitle) {
        this.dispatchOnClose();
        this.#currentProject.title = projectTitle;
    }
}

export { ProjectSettingsController }
