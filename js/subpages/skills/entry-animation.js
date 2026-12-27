window.PortfolioSkillsEntryAnimation = (() => {
    function animateGroups(root, selectors) {
        if (!root) {
            return;
        }

        const groups = selectors.map(selector => root.querySelectorAll(selector));
        const reducedMotion =
            document.documentElement.classList.contains("reduced-motion");

        groups.forEach(elements => {
            elements.forEach((element, index) => {
                if (!reducedMotion) {
                    element.classList.remove("skills-animate-in");
                }

                element.style.setProperty("--skills-animation-index", index);
            });
        });

        if (!reducedMotion) {
            void root.offsetWidth;
        }

        groups.forEach(elements => {
            elements.forEach(element => {
                element.classList.add("skills-animate-in");
            });
        });
    }

    function playEntry(root) {
        animateGroups(root, [".skills-tab", ".skills-item"]);
    }

    function playCategory(root) {
        animateGroups(root, [".skills-item"]);
    }

    return {
        playEntry,
        playCategory
    };
})();