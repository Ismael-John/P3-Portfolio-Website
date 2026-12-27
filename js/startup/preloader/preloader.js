window.PortfolioAssetPreloader = (() => {
    const assets = PortfolioPreloaderAssets;
    const progress = PortfolioPreloaderProgress;
    const tasks = PortfolioPreloaderTasks;

    let loadingPromise = null;
    let applicationReady = Promise.resolve();
    let applicationFailed = false;

    function setApplicationReady(promise) {
        applicationReady = promise;
        applicationFailed = false;

        applicationReady.catch(() => {
            applicationFailed = true;
        });
    }

    async function preparePlayback() {
        if (progress.hasFailures()) {
            throw new Error("Required resources unavailable");
        }

        if (typeof window.PortfolioAudio?.prepareStartup !== "function") {
            throw new Error("Audio preparation unavailable");
        }

        if (typeof window.PortfolioStartupIntro?.prepare !== "function") {
            throw new Error("Intro preparation unavailable");
        }

        await PortfolioAudio.prepareStartup();
        await document.fonts.ready;
        await PortfolioStartupIntro.prepare();

        await new Promise(resolve => {
            requestAnimationFrame(() => {
                requestAnimationFrame(resolve);
            });
        });
    }

    async function run() {
        const loadingTasks = tasks.createTasks();

        progress.reset(loadingTasks.length + 2);

        await tasks.runQueue(loadingTasks);

        await tasks.runTask({
            label: "Application initialization",
            load: () => applicationReady
        });

        await tasks.runTask({
            label: "Final playback preparation",
            load: preparePlayback
        });

        return progress.finish();
    }

    function start() {
        if (!loadingPromise) {
            loadingPromise = run();
        }

        return loadingPromise;
    }

    function retry() {
        if (applicationFailed) {
            window.location.reload();
            return loadingPromise;
        }

        if (!progress.isLoading()) {
            loadingPromise = null;
        }

        return start();
    }

    return {
        start,
        retry,
        onProgress: progress.onProgress,
        getProgress: progress.getProgress,
        getStatus: progress.getStatus,
        getMediaURL: assets.getMediaURL,
        prepareFonts: assets.prepareFonts,
        waitForMedia: assets.waitForMedia,
        setApplicationReady,
        isReady: progress.isReady
    };
})();