window.PortfolioPreloaderTasks = (() => {
    const config = PortfolioPreloaderConfig;
    const assets = PortfolioPreloaderAssets;
    const progress = PortfolioPreloaderProgress;

    function getImagePaths() {
        const paths = new Set();

        config.interfaceImages.forEach(name => {
            paths.add("assets/images/" + name);
        });

        document.querySelectorAll("img[src]").forEach(image => {
            paths.add(image.getAttribute("src"));
        });

        return Array.from(paths).filter(Boolean);
    }

    function createTasks() {
        const tasks = [
            {
                label: "Startup fonts",
                load: assets.prepareFonts
            }
        ];

        config.soundFiles.forEach(name => {
            tasks.push({
                label: name,
                load: () => assets.downloadMedia("assets/sounds/" + name)
            });
        });

        document.querySelectorAll("video").forEach(video => {
            tasks.push({
                label: assets.getVideoPath(video),
                load: () => assets.prepareVideo(video)
            });
        });

        getImagePaths().forEach(path => {
            tasks.push({
                label: path,
                load: () => assets.prepareImage(path)
            });
        });

        return tasks;
    }

    async function runTask(task) {
        try {
            await task.load();
            progress.recordSuccess();
        } catch (error) {
            progress.recordFailure(task.label, error);
        } finally {
            progress.completeTask();
        }
    }

    async function runQueue(tasks) {
        let index = 0;

        async function worker() {
            while (index < tasks.length) {
                const task = tasks[index];
                index++;

                await runTask(task);
            }
        }

        const workerCount = Math.min(config.concurrency, tasks.length);
        const workers = [];

        for (let i = 0; i < workerCount; i++) {
            workers.push(worker());
        }

        await Promise.all(workers);
    }

    return {
        createTasks,
        runTask,
        runQueue
    };
})();