(() => {
    const selector = "#background-video, .portfolio-page-video";
    const pausedVideos = new Set();

    function suspend(video) {
        if (video.paused || video.ended) {
            return;
        }

        pausedVideos.add(video);
        video.pause();
    }

    function canResume(video) {
        if (!video.isConnected || video.ended ||
            !PortfolioVisibility.isDisplayed(video)) {
            return false;
        }

        if (video.id === "background-video") {
            const menu = document.querySelector(".menu");
            const intro = document.getElementById("intro");

            return !menu.classList.contains("animations-paused") &&
                getComputedStyle(intro).display === "none";
        }

        return Boolean(video.closest(
            ".portfolio-page.opened, .portfolio-page.forward-reveal, " +
            ".portfolio-page.active.reduced-motion-page-fade:not(.reduced-motion-page-leave)"
        ));
    }

    function resumeVideos() {
        const videos = Array.from(pausedVideos);
        pausedVideos.clear();

        if (PortfolioReducedMotionPreference.shouldFreezeVideos()) {
            return;
        }

        videos.forEach(video => {
            if (canResume(video)) {
                video.play().catch(error => {
                    if (error.name !== "AbortError") {
                        console.warn("Could not resume video:", error);
                    }
                });
            }
        });
    }

    function handleVisibilityChange() {
        if (document.hidden) {
            document.querySelectorAll(selector).forEach(suspend);
        } else {
            resumeVideos();
        }
    }

    function handlePlay(event) {
        const video = event.target;

        if (document.hidden &&
            video instanceof HTMLVideoElement &&
            video.matches(selector)) {
            suspend(video);
        }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("play", handlePlay, true);

    handleVisibilityChange();
})();