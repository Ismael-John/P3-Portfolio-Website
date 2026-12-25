window.PortfolioPreloaderAssets = (() => {
    const config = PortfolioPreloaderConfig;

    const media = new Map();
    const images = new Map();

    const pendingMedia = new Map();
    const pendingImages = new Map();

    function normalize(path) {
        return new URL(path, document.baseURI).href;
    }

    async function prepareFonts() {
        await Promise.all(
            config.fontDefinitions.map(async definition => {
                const loaded = await document.fonts.load(definition);

                if (!loaded.length) {
                    throw new Error("Font unavailable: " + definition);
                }
            })
        );
    }

    async function fetchMedia(path, key) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), config.timeout);

        try {
            const response = await fetch(key, {
                signal: controller.signal
            });

            if (!response.ok) {
                throw new Error("HTTP " + response.status + ": " + path);
            }

            const blob = await response.blob();

            if (!blob.size) {
                throw new Error("Empty media: " + path);
            }

            const extension = path.split(".").pop().toLowerCase();
            const resource = new Blob([blob], {
                type: config.mediaTypes[extension] || blob.type
            });

            const url = URL.createObjectURL(resource);

            media.set(key, url);

            return url;
        } finally {
            clearTimeout(timer);
        }
    }

    async function downloadMedia(path) {
        const key = normalize(path);

        if (media.has(key)) {
            return media.get(key);
        }

        if (pendingMedia.has(key)) {
            return pendingMedia.get(key);
        }

        const download = fetchMedia(path, key);

        pendingMedia.set(key, download);

        try {
            return await download;
        } finally {
            pendingMedia.delete(key);
        }
    }

    function getMediaURL(path) {
        return path ? media.get(normalize(path)) || null : null;
    }

    async function prepareImage(path) {
        const key = normalize(path);

        if (images.has(key)) {
            return;
        }

        if (pendingImages.has(key)) {
            return pendingImages.get(key);
        }

        const image = new Image();

        image.src = key;

        const preparation = image.decode().then(() => {
            images.set(key, image);
        });

        pendingImages.set(key, preparation);

        try {
            await preparation;
        } finally {
            pendingImages.delete(key);
        }
    }

    function waitForMedia(element, label, options = {}) {
        const { timeout = config.timeout, allowTimeout = false } = options;

        return new Promise((resolve, reject) => {
            const events = [
                "loadeddata",
                "canplay",
                "canplaythrough",
                "progress"
            ];

            const timer = setTimeout(() => {
                if (element.error) {
                    handleError();
                    return;
                }

                if (allowTimeout) {
                    cleanup();
                    resolve();
                    return;
                }

                fail("Media timed out: " + label);
            }, timeout);

            function cleanup() {
                clearTimeout(timer);

                events.forEach(event => {
                    element.removeEventListener(event, check);
                });

                element.removeEventListener("error", handleError);
            }

            function fail(message) {
                cleanup();
                reject(new Error(message));
            }

            function handleError() {
                fail("Media failed: " + label);
            }

            function check() {
                if (element.error) {
                    handleError();
                    return;
                }

                if (element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
                    cleanup();
                    resolve();
                }
            }

            events.forEach(event => {
                element.addEventListener(event, check);
            });

            element.addEventListener("error", handleError);

            check();
        });
    }

    function getVideoPath(video) {
        return video.dataset.originalSource ||
            video.getAttribute("src") ||
            video.querySelector("source[src]")?.getAttribute("src");
    }

    function getPlaybackPath(path) {
        if (!window.matchMedia(config.mobileVideoQuery).matches) {
            return path;
        }

        const name = path.split("/").pop();
        return config.mobileVideoFolder + name;
    }

    async function prepareVideo(video) {
        const path = getVideoPath(video);

        if (!path) {
            throw new Error("Video source missing");
        }

        video.dataset.originalSource = path;

        const url = await downloadMedia(getPlaybackPath(path));

        video.preload = "auto";

        if (video.getAttribute("src") !== url) {
            video.src = url;
            video.load();
        }

        await waitForMedia(video, path);
    }

    return {
        prepareFonts,
        downloadMedia,
        getMediaURL,
        prepareImage,
        waitForMedia,
        getVideoPath,
        prepareVideo
    };
})();