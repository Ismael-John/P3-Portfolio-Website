window.SocialPage = (() => {
    "use strict";

    const socialScale = 1.05;

    let page = null;
    let list = null;
    let wasVisible = false;

    function updateScale() {
        if (!page || !page.isConnected) {
            return;
        }

        page.style.setProperty("--social-scale", String(socialScale));
    }

    function isPageVisible() {
        return PortfolioSocialVisibility.isVisible(page);
    }

    function replayEntrance() {
        PortfolioSocialAnimation.replay(list, isPageVisible);
    }

    function checkPageVisibility() {
        const visible = isPageVisible();

        if (visible && !wasVisible) {
            replayEntrance();
        }

        wasVisible = visible;
    }

    function initialize() {
        const foundPage = document.getElementById("page-social");

        if (!foundPage) {
            page = null;
            list = null;
            wasVisible = false;

            return false;
        }

        const existingList = foundPage.querySelector(".social-list");

        if (page === foundPage && existingList) {
            list = existingList;
            return true;
        }

        page = foundPage;
        wasVisible = false;

        PortfolioSocialAudio.initialize();
        PortfolioSocialPortraits.preloadPortraits();

        page.querySelectorAll(
            ".social-contact-title, .social-connect-info, .social-list"
        ).forEach(element => {
            element.remove();
        });

        const connectInfo = PortfolioSocialMarkup.createConnectInfo();

        list = PortfolioSocialMarkup.createList();

        page.append(connectInfo, list);

        updateScale();

        return true;
    }

    function start() {
        PortfolioSocialVisibility.watch(initialize, checkPageVisibility);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }

    return {
        initialize,
        updateScale,
        replayEntrance,
        checkPageVisibility
    };
})();