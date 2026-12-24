window.PortfolioSkillsEvents = (() => {
    let initialized = false;
    let actions = null;

    function handleClick(event) {
        const root = actions.getRoot();

        if (!root || !root.contains(event.target)) {
            return;
        }

        const tab = event.target.closest("[data-skills-tab]");

        if (tab) {
            actions.selectCategory(Number(tab.dataset.skillsTab));
            return;
        }

        const item = event.target.closest("[data-skills-item]");

        if (item) {
            actions.toggleSkill(Number(item.dataset.skillsItem));
        }
    }

    function handleMouseover(event) {
        const root = actions.getRoot();

        if (!root || !root.contains(event.target)) {
            return;
        }

        const target = event.target.closest(".skills-tab, .skills-item");

        if (!target || target.contains(event.relatedTarget)) {
            return;
        }

        if (target.matches(".skills-tab")) {
            actions.hoverCategory(Number(target.dataset.skillsTab));
        } else {
            actions.selectSkill(Number(target.dataset.skillsCard));
        }
    }

    function initialize(newActions) {
        actions = newActions;

        if (initialized) {
            return;
        }

        initialized = true;

        document.addEventListener("click", handleClick);
        document.addEventListener("mouseover", handleMouseover);
    }

    return { initialize };
})();