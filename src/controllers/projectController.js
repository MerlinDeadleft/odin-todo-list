import { ControllerBase } from "./controllerBase.js";
import { ProjectView } from "src/views/projectView.js";
import { ProjectsModel, Project } from "src/models/projectsModel.js";
import { ModalDialogService } from "src/services/modalDialogService.js";
import { ProjectSettingsController } from "./modals/projectSettingsController.js";
import { MessagingService } from "src/services/messagingService.js";
import { MessageType } from "src/utils/enums.js";
import { AddTodoController } from "./modals/addTodoController.js";

class ProjectController extends ControllerBase {
    static dependencies = [ProjectView, ProjectsModel, ModalDialogService, MessagingService];

    /** @type{ProjectsModel} */
    #projectsModel;
    /** @type{ModalDialogService} */
    #modalDialogService;
    /** @type{MessagingService} */
    #messagingService;

    /** @type{Project} */
    #currentProject;

    #unsubscribeUpdateProjectSettingsMessages;

    /**
     * @param {ProjectView} projectView
     */
    constructor(projectId, projectView, projectsModel, modalDialogService, messagingService) {
        super();
        this.view = projectView;
        this.#projectsModel = projectsModel;
        this.#modalDialogService = modalDialogService;
        this.#messagingService = messagingService;

        this.#currentProject = this.#projectsModel.getProjectById(projectId);
        
        this.view.setViewData(this.#currentProject);
        this.view.onProjectSettingsClicked.addEventListener(() => this.#handleOnProjectSettingsClicked())
        this.view.onAddTodoButtonClicked.addEventListener(() => this.#handleAddTodoButtonClicked());

        this.#unsubscribeUpdateProjectSettingsMessages = this.#messagingService.susbscribe(MessageType.UPDATE_PROJECT_SETTINGS, () => this.#handleProjectSettingsUpdated());
    }

    cleanUp() {
        this.#unsubscribeUpdateProjectSettingsMessages();
    }

    #handleOnProjectSettingsClicked() {
        this.#modalDialogService.showModal(ProjectSettingsController, "any", this.#currentProject.id);
    }

    #handleAddTodoButtonClicked() {
        const projectIdTitleMap = this.#projectsModel.projects.map(x => ({ id: x.id, title: x.title }));
        this.#modalDialogService.showModal(AddTodoController, "any", "", projectIdTitleMap);
    }

    #handleProjectSettingsUpdated() {
        this.view.updateTitle(this.#currentProject.title);
    }
}

export { ProjectController }
