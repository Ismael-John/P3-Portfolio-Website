window.PortfolioPageVideo = (() => {
    function get(page) {
        if (!page) {
            return null;
        }

        return page.querySelector(".portfolio-page-video");
    }

    function pause(page) {
        const video = get(page);

        if (video) {
            video.pause();
        }
    }

    function reset(page) {
        const video = get(page);

        if (video) {
            video.pause();
            video.currentTime = 0;
        }
    }

    function prepare(page, onReady) {
        const video = get(page);

        if (video) {
            reset(page);

            const playPromise = video.play();

            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(error => {
                    console.log("Page video could not play:", error);
                });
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