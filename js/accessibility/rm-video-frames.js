window.PortfolioReducedMotionVideoFrames = (() => {
    const config = window.PortfolioReducedMotionVideoConfig;
    const videos = window.PortfolioReducedMotionVideoList;
    const preference = window.PortfolioReducedMotionPreference;

    const frozenVideos = new WeakSet();
    const pendingVideos = new WeakMap();

    function getFrameTime(video) {
        const name = videos.getName(video);
        const time = config.frameTimes[name];

        if (!Number.isFinite(time) || time < 0) {
            return 0;
        }

        if (Number.isFinite(video.duration) && video.duration > 0) {
            return Math.min(time, Math.max(0, video.duration - 0.05));
        }

        return time;
    }

    function cancelPendingFrame(video) {
        const listener = pendingVideos.get(video);

        if (listener) {
            video.removeEventListener("loadedmetadata", listener);
            pendingVideos.delete(video);
        }
    }

    function freeze(video) {
        cancelPendingFrame(video);
        frozenVideos.add(video);

        if (!video.paused) {
            video.pause();
        }
    }

    function waitForMetadata(video) {
        if (pendingVideos.has(video)) {
            return;
        }

        function onMetadata() {
            pendingVideos.delete(video);
            prepare(video);
        }

        pendingVideos.set(video, onMetadata);
        video.addEventListener("loadedmetadata", onMetadata, {
            once: true
        });
    }

    function prepare(video) {
        if (!preference.shouldFreezeVideos() || !videos.contains(video)) {
            return;
        }

        if (!video.paused) {
            video.pause();
        }

        if (frozenVideos.has(video)) {
            return;
        }

        if (video.readyState === 0) {
            waitForMetadata(video);
            return;
        }

        const time = getFrameTime(video);

        if (Math.abs(video.currentTime - time) > 0.05) {
            video.currentTime = time;
        }
    }

    function reset(video) {
        frozenVideos.delete(video);
        cancelPendingFrame(video);
    }

    return {
        freeze,
        prepare,
        reset
    };
})();