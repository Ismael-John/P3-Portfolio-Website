window.PortfolioStartupLoading = (() => {
    let startButton;
    let assetLoader;
    let loadingPercentage;

    let initialized = false;
    let assetsReady = false;
    let loadingFailed = false;
    let readyCallback;
    let unsubscribeProgress = null;

    function updateProgress(percentage, status = null) {
        const progress = Math.max(0, Math.min(100, Math.floor(percentage)));

        if (assetLoader) {
            assetLoader.style.setProperty("--startup-progress", progress + "%");
            assetLoader.setAttribute("aria-valuenow", String(progress));
            assetLoader.classList.toggle("is-ready", assetsReady);
        }

        if (!loadingPercentage) {
            return;
        }

        if (assetsReady) {
            loadingPercentage.textContent = "Click to enter site!";
            return;
        }

        if (loadingFailed) {
            const count = status?.failed ?? 0;
            loadingPercentage.textContent = count > 0
                ? "Loading failed (" + count + ") — click to retry"
                : "Loading failed — click to retry";
            return;
        }

        loadingPercentage.textContent = progress + "%";
    }

    function setRetryAvailable(available) {
        loadingFailed = available;

        if (!loadingPercentage) {
            return;
        }

        loadingPercentage.style.cursor = available ? "pointer" : "";

        if (available) {
            loadingPercentage.setAttribute("role", "button");
            loadingPercentage.setAttribute("tabindex", "0");
            loadingPercentage.setAttribute("aria-label", "Retry loading website assets");
        } else {
            loadingPercentage.removeAttribute("role");
            loadingPercentage.removeAttribute("tabindex");
            loadingPercentage.removeAttribute("aria-label");
        }
    }

    function showFailure(status) {
        assetsReady = false;
        startButton.disabled = true;

        setRetryAvailable(true);
        updateProgress(status?.progress ?? 0, status);

        console.error("Essential startup assets failed:", status?.failures ?? []);
    }

    function finishLoading(status) {
        if (!status?.ready) {
            showFailure(status);
            return;
        }

        setRetryAvailable(false);
        assetsReady = true;
        updateProgress(100, status);

        startButton.disabled = false;

        if (readyCallback) {
            readyCallback();
        }

        unsubscribeProgress?.();
        unsubscribeProgress = null;

        loadingPercentage?.removeEventListener("click", retryLoading);
        loadingPercentage?.removeEventListener("keydown", handleRetryKey);
    }

    async function retryLoading() {
        if (!loadingFailed) {
            return;
        }

        setRetryAvailable(false);
        assetsReady = false;
        startButton.disabled = true;
        updateProgress(0);

        try {
            const status = await PortfolioAssetPreloader.retry();
            finishLoading(status);
        } catch (error) {
            console.error("Asset retry failed:", error);
            showFailure(window.PortfolioAssetPreloader?.getStatus());
        }
    }

    function handleRetryKey(event) {
        if (loadingFailed && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            retryLoading();
        }
    }

    function initialize(onReady) {
        if (initialized) {
            return;
        }

        initialized = true;

        startButton = document.getElementById("startup-evoker-button");
        assetLoader = document.getElementById("startup-asset-loader");
        loadingPercentage = document.getElementById("startup-loading-percentage");

        readyCallback = onReady;
        assetsReady = false;
        loadingFailed = false;
        startButton.disabled = true;

        if (loadingPercentage) {
            loadingPercentage.addEventListener("click", retryLoading);
            loadingPercentage.addEventListener("keydown", handleRetryKey);
        }

        updateProgress(0);

        if (!window.PortfolioAssetPreloader) {
            showFailure({
                progress: 0,
                failed: 1,
                failures: [
                    {
                        label: "PortfolioAssetPreloader",
                        message: "Module missing"
                    }
                ]
            });

            return;
        }

        unsubscribeProgress = PortfolioAssetPreloader.onProgress(updateProgress);

        PortfolioAssetPreloader.start()
            .then(finishLoading)
            .catch(error => {
                console.error("Startup preloading failed:", error);
                showFailure(PortfolioAssetPreloader.getStatus());
            });
    }

    function isReady() {
        return assetsReady;
    }

    return {
        initialize,
        isReady
    };
})();