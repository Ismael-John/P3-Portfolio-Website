window.PortfolioReducedMotionVideos = (() => {
    const videos = window.PortfolioReducedMotionVideoList;
    const frames = window.PortfolioReducedMotionVideoFrames;
    const preference = window.PortfolioReducedMotionPreference;

    let initialized = false;

    function refresh() {
        videos.refresh();

        if (preference.shouldFreezeVideos()) {
            for (const video of videos.getAll()) {
                frames.prepare(video);
            }
        }
    }

    function freezeAll() {
        for (const video of videos.getAll()) {
            frames.freeze(video);
        }
    }

    function resume() {
        for (const video of videos.getAll()) {
            frames.reset(video);
        }

        const video = videos.getActive();

        if (video) {
            video.play().catch(error => {
                console.warn("Could not resume video:", error);
            });
        }
    }

    function shouldPause(video) {
        return preference.shouldFreezeVideos() && videos.contains(video);
    }

    function handlePlay(event) {
        const video = event.target;

        if (shouldPause(video)) {
            frames.prepare(video);
        }
    }

    function handleSeeked(event) {
        const video = event.target;

        if (shouldPause(video) && !video.paused) {
            video.pause();
        }
    }

    function initialize() {
        if (initialized) {
            return;
        }

        initialized = true;
        refresh();

        document.addEventListener("play", handlePlay, true);
        document.addEventListener("seeked", handleSeeked, true);
    }

    return {
        initialize,
        refresh,
        freezeAll,
        resume
    };
})();