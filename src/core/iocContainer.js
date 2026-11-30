class IocContainer {
    #singletonServices = new Map();
    #instances = new Map();
    #transientServices = new Map();

    constructor() {
        this.#singletonServices.set(IocContainer, IocContainer);
        this.#instances.set(IocContainer, this);
    }

    registerSingleton(type, implementation = type) {
        this.#singletonServices.set(type, implementation);
    }

    registerTransient(type, implementation = type) {
        this.#transientServices.set(type, implementation);
    }

    resolveDependencies(type, ...customData) {
        if(this.#singletonServices.has(type)) {
            return this.#resolveSingleton(type);
        }

        return this.#resolveTransient(type, customData);
    }

    #resolveSingleton(type) {
        if(this.#instances.has(type)) {
            return this.#instances.get(type);
        }

        const implementation = this.#singletonServices.get(type);
        if(!implementation) {
            throw new Error(`Dependency ${type.name} is not registered!`);
        }

        const instance = this.#createInstance(implementation);
        this.#instances.set(type, instance);

        return instance;
    }

    #resolveTransient(type, customData) {
        const implementation = this.#transientServices.get(type);
        if(!implementation) {
            throw new Error(`Dependency ${type.name} is not registered!`);
        }

        return this.#createInstance(implementation, ...customData);
    }

    #createInstance(implementation, customData = []) {
        const dependencies = implementation.dependencies || [];
        const resolvedDependencies = dependencies.map(dependency => this.resolveDependencies(dependency));

        const allArgs = [...customData, ...resolvedDependencies];

        return new implementation(...allArgs);
    }
}

export { IocContainer }
