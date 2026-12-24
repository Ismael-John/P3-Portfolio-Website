window.PortfolioMenuEvents = (() => {
    let initialized = false;

    function isIntroLocked() {
        if (typeof window.PortfolioStartup?.isIntroSoundFinished !== "function") {
            return false;
        }

        return !PortfolioStartup.isIntroSoundFinished();
    }

    function canInteract() {
        return PortfolioMenuState.isEnabled() && !isIntroLocked();
    }

    function handleMouseEnter(button) {
        if (!canInteract() || PortfolioMenuSelection.isSelected(button)) {
            return;
        }

        PortfolioAudio.play("hover");
        PortfolioMenuSelection.select(button);
    }

    function handleClick(button, hitbox) {
        if (!canInteract()) {
            return;
        }

        const navigate = PortfolioMenuState.getNavigateCallback();

        if (!navigate) {
            return;
        }

        const buttonName = button.getAttribute("aria-label");

        PortfolioMenuVisibility.disable();
        PortfolioAudio.play("click");

        navigate(buttonName, hitbox);
    }

    function syncHoveredButton() {
        if (!canInteract()) {
            return;
        }

        const hoveredItem = PortfolioMenuState.getMenuItems().find(item => {
            return item.hitbox?.matches(":hover");
        });

        if (hoveredItem) {
            handleMouseEnter(hoveredItem.button);
        }
    }

    function handleIntroSoundFinished() {
        requestAnimationFrame(syncHoveredButton);
    }

    function attachToItem(item) {
        item.hitbox.addEventListener("mouseenter", () => {
            handleMouseEnter(item.button);
        });

        item.hitbox.addEventListener("click", () => {
            handleClick(item.button, item.hitbox);
        });
    }

    function initialize() {
        if (initialized) {
            return;
        }

        initialized = true;

        PortfolioMenuState.getMenuItems().forEach(attachToItem);

        window.addEventListener(
            "portfolio:intro-sound-finished",
            handleIntroSoundFinished
        );
    }

    return {
        initialize
    };
})();