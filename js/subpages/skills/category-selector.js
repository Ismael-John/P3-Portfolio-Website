window.PortfolioSkillsCategorySelector = (() => {
    let position = null;

    function translate(x, y) {
        return "translate3d(" + x + "px, " + y + "px, 0)";
    }

    function getTab(root, index) {
        return root.querySelector("[data-skills-tab='" + index + "']");
    }

    function positionSelector(root, index, instantRed = false) {
        if (!root) {
            return;
        }

        const tabs = root.querySelector(".skills-tabs");
        const tab = getTab(root, index);

        if (!tabs || !tab) {
            return;
        }

        const white = tabs.querySelector(".skills-selector-white");
        const red = tabs.querySelector(".skills-selector-red");

        if (!white || !red) {
            return;
        }

        const style = getComputedStyle(tabs);

        function number(name) {
            return parseFloat(style.getPropertyValue(name)) || 0;
        }

        const x = number("--skills-category-selected-x");

        const y = tab.offsetTop +
            (tab.offsetHeight - white.offsetHeight) / 2 +
            number("--skills-category-selected-y");

        if (instantRed) {
            red.style.transition = "none";
        }

        white.style.transform = translate(x, y);

        red.style.transform = translate(
            x + number("--skills-selector-red-offset-x"),
            y + number("--skills-selector-red-offset-y")
        );

        tabs.classList.add("skills-selector-ready");

        if (instantRed) {
            void red.offsetHeight;
            red.style.transition = "";
        }

        position = index;

        tabs.querySelectorAll(".skills-tab").forEach(button => {
            button.classList.toggle(
                "skills-selector-active",
                Number(button.dataset.skillsTab) === index
            );
        });
    }

    function move(root, index, playHover = true) {
        if (!root || !Number.isInteger(index) || position === index) {
            return;
        }

        if (!getTab(root, index)) {
            return;
        }

        positionSelector(root, index);

        if (playHover) {
            PortfolioSkillsAudio.play("hover");
        }
    }

    function bind(root, getActiveCategory) {
        const tabs = root.querySelector(".skills-tabs");

        if (!tabs) {
            return;
        }

        const white = tabs.querySelector(".skills-selector-white");
        const red = tabs.querySelector(".skills-selector-red");

        if (white) {
            white.style.pointerEvents = "none";
        }

        if (red) {
            red.style.pointerEvents = "none";
        }

        tabs.addEventListener("mouseleave", () => {
            move(root, getActiveCategory(), false);
        });
    }

    function reset() {
        position = null;
    }

    function getPosition() {
        return position;
    }

    return {
        positionSelector,
        move,
        bind,
        reset,
        getPosition
    };
})();