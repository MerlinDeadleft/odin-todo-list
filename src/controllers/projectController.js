import { ControllerBase } from "./controllerBase.js";
import { ProjectView } from "src/views/projectView.js";
import { ProjectsModel, Project } from "src/models/projectsModel.js";
import { ModalDialogService } from "src/services/modalDialogService.js";
import { ProjectSettingsController } from "./modals/projectSettingsController.js";

class ProjectController extends ControllerBase {
    static dependencies = [ProjectView, ProjectsModel, ModalDialogService];

    /** @type{ProjectsModel} */
    #projectsModel;
    /** @type{ModalDialogService} */
    #modalDialogService;

    /** @type{Project} */
    #currentProject;

    /**
     * @param {ProjectView} projectView
     */
    constructor(projectId, projectView, projectsModel, modalDialogService) {
        super();
        this.view = projectView;
        this.#projectsModel = projectsModel;
        this.#modalDialogService = modalDialogService;

        this.#currentProject = this.#projectsModel.getProjectById(projectId);
        this.view.setViewData(this.#currentProject);
        this.view.onProjectSettingsClicked.addEventListener(() => this.#handleOnProjectSettingsClicked())
    }

    #handleOnProjectSettingsClicked() {
        this.#modalDialogService.showModal(ProjectSettingsController, "any", this.#currentProject.id);
        // /** @type{ProjectSettingsController} */
        // const projectSettingsController = projectSettingsModal.controller;
    }
}

export { ProjectController }
