window.PortfolioMenuVisibility = (() => {
    function setHitboxesEnabled(enabled) {
        PortfolioMenuState.setEnabled(enabled);
        PortfolioMenuState.getMenu().classList.toggle("navigation-locked", !enabled);

        PortfolioMenuState.getMenuItems().forEach(item => {
            item.hitbox.style.pointerEvents = enabled ? "auto" : "none";
        });
    }

    function enable() {
        setHitboxesEnabled(true);
    }

    function disable() {
        setHitboxesEnabled(false);
    }

    function getSideTextElements() {
        return [
            PortfolioMenuState.getSideText(),
            PortfolioMenuState.getSideTextTop()
        ];
    }

    function setSideTextVisibility(visible) {
        getSideTextElements().forEach(element => {
            if (visible) {
                element.style.display = "block";
            }

            element.style.visibility = visible ? "visible" : "hidden";
        });
    }

    function showElements() {
        const menu = PortfolioMenuState.getMenu();
        menu.style.display = "flex";
        menu.style.visibility = "visible";

        setSideTextVisibility(true);
    }

    function hideElements() {
        PortfolioMenuState.getMenu().style.display = "none";

        getSideTextElements().forEach(element => {
            element.style.display = "none";
        });
    }

    function show() {
        const mainMenu = PortfolioMenuState.getMainMenu();
        const menu = PortfolioMenuState.getMenu();
        const mainVideo = PortfolioMenuState.getMainVideo();

        mainMenu.style.display = "block";

        showElements();
        menu.classList.remove("animations-paused");

        PortfolioHologram.restore();

        const intro = document.getElementById("intro");
        if (getComputedStyle(intro).display === "none") {
            if (PortfolioReducedMotionPreference.isEnabled()) {
                PortfolioReducedMotionVideoFrames.prepare(mainVideo);
            } else {
                mainVideo.play().catch(console.warn);
            }
        }
    }

    function pauseForForwardTransition() {
        if (!window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
            return;
        }

        PortfolioMenuState.getMenu().classList.add("animations-paused");

        const mainVideo = PortfolioMenuState.getMainVideo();

        if (!mainVideo.paused) {
            mainVideo.pause();
        }
    }

    function hide() {
        const menu = PortfolioMenuState.getMenu();
        const mainVideo = PortfolioMenuState.getMainVideo();

        menu.style.visibility = "hidden";
        menu.classList.add("animations-paused");

        setSideTextVisibility(false);

        PortfolioHologram.hide();
        mainVideo.pause();
        PortfolioStartupIntro.finishHiddenIntro();
    }

    return {
        enable,
        disable,
        show,
        hide,
        pauseForForwardTransition,
        showElements,
        hideElements
    };
})();