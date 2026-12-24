
window.PortfolioReducedMotionVideoList = (() => {
    const config = window.PortfolioReducedMotionVideoConfig;
    const videos = new Map();

    function refresh() {
        videos.clear();

        for (const name in config.selectors) {
            const video = document.querySelector(config.selectors[name]);

            if (video instanceof HTMLVideoElement) {
                videos.set(video, name);
            }
        }
    }

    function contains(video) {
        return videos.has(video);
    }

    function getName(video) {
        return videos.get(video);
    }

    function getAll() {
        return videos.keys();
    }

    function isMainMenuActive() {
        const menu = document.getElementById("main-menu");

        if (!menu) {
            return false;
        }

        const style = getComputedStyle(menu);

        if (style.display === "none" || style.visibility === "hidden") {
            return false;
        }

        return !document.querySelector(
            ".portfolio-page.active, .portfolio-page.opened"
        );
    }

    function isActive(video) {
        if (getName(video) === "main") {
            return isMainMenuActive();
        }

        const page = video.closest(".portfolio-page");

        if (!page) {
            return false;
        }

        return page.classList.contains("active") ||
               page.classList.contains("opened");
    }

    function getActive() {
        for (const video of getAll()) {
            if (isActive(video)) {
                return video;
            }
        }

        return null;
    }

    return {
        refresh,
        contains,
        getName,
        getAll,
        getActive
    };
})();
