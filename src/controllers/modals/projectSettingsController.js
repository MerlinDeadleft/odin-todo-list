import { ProjectSettingsView } from "src/views/modals/projectSettingsView.js";
import { ModalControllerBase } from "./modalControllerBase.js";
import { ProjectsModel, Project } from "src/models/projectsModel.js";
import { MessagingService } from "src/services/messagingService.js";
import { MessageType } from "src/utils/enums.js";

class ProjectSettingsController extends ModalControllerBase {
    static dependencies = [ProjectSettingsView, ProjectsModel, MessagingService];

    /** @type{ProjectsModel} */
    #projectsModel;
    /** @type{MessagingService} */
    #messagingService;

    /** @type{Project} */
    #currentProject;

    /**
     * @param {ProjectSettingsView} projectSettingsView 
     */
    constructor(projectId, projectSettingsView, projectsModel, messagingService) {
        super();

        this.view = projectSettingsView;
        this.#projectsModel = projectsModel;
        this.#messagingService = messagingService;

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

        this.#messagingService.publishMessage(MessageType.UPDATE_PROJECT_SETTINGS, this.#currentProject.id);
    }
}

export { ProjectSettingsController }
