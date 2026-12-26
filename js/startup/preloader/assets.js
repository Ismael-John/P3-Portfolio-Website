window.PortfolioPreloaderAssets = (() => {
    const config = PortfolioPreloaderConfig;

    const useMobileVideos =
        window.matchMedia(config.mobileVideoQuery).matches &&
        Math.max(window.screen.width, window.screen.height) <=
            config.mobileVideoMaxScreenSize;

    const media = new Map();
    const images = new Map();

    const pendingMedia = new Map();
    const pendingImages = new Map();

    let fontPreparation = null;

    function normalize(path) {
        return new URL(path, document.baseURI).href;
    }

    function prepareFonts() {
        if (!fontPreparation) {
            fontPreparation = Promise.all(
                config.fontDefinitions.map(async definition => {
                    const loaded = await document.fonts.load(definition);

                    if (!loaded.length) {
                        throw new Error("Font unavailable: " + definition);
                    }
                })
            ).catch(error => {
                fontPreparation = null;
                throw error;
            });
        }

        return fontPreparation;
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
            const type = config.mediaTypes[extension] || blob.type;
            const resource = blob.type === type
                ? blob
                : new Blob([blob], { type });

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

    function releaseMediaURL(url) {
        for (const [key, cachedURL] of media) {
            if (cachedURL === url) {
                URL.revokeObjectURL(cachedURL);
                media.delete(key);
                return;
            }
        }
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

        if (element.error) {
            return Promise.reject(new Error("Media failed: " + label));
        }

        if (element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
            return Promise.resolve();
        }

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
        if (!useMobileVideos) {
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
        releaseMediaURL,
        prepareImage,
        waitForMedia,
        getVideoPath,
        prepareVideo
    };
})();