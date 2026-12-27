window.PortfolioPageVideo = (() => {
    function get(page) {
        if (!page) {
            return null;
        }

        return page.querySelector(".portfolio-page-video");
    }

    function pause(page) {
        const video = get(page);

        if (video && !video.paused) {
            video.pause();
        }
    }

    function reset(page) {
        const video = get(page);

        if (!video) {
            return;
        }

        if (!video.paused) {
            video.pause();
        }

        if (video.currentTime !== 0) {
            video.currentTime = 0;
        }
    }

    function pauseMenuForTransition() {
        if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
            return;
        }

        const mainVideo = document.getElementById("background-video");

        if (mainVideo && !mainVideo.paused) {
            mainVideo.pause();
        }
    }

    function prepare(page, onReady) {
        const video = get(page);

        if (video) {
            reset(page);

            if (PortfolioReducedMotionPreference.shouldFreezeVideos()) {
                PortfolioReducedMotionVideoFrames.prepare(video);
            } else {
                pauseMenuForTransition();

                const playPromise = video.play();

                if (playPromise && typeof playPromise.catch === "function") {
                    playPromise.catch(error => {
                        console.log("Page video could not play:", error);
                    });
                }
            }
        }

        if (onReady) {
            onReady();
        }
    }

    return {
        get,
        prepare,
        pause,
        reset
    };
})();