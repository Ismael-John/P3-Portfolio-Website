window.PortfolioSkillsProgress = (() => {
    const MAX_LEVEL = 10;

    function create(level) {
        const value = Math.max(
            0,
            Math.min(MAX_LEVEL, Number(level) || 0)
        );

        const progress = document.createElement("div");

        progress.className = "skills-progress";
        progress.setAttribute("role", "progressbar");
        progress.setAttribute("aria-label", "Self-assessed proficiency");
        progress.setAttribute("aria-valuemin", "0");
        progress.setAttribute("aria-valuemax", MAX_LEVEL);
        progress.setAttribute("aria-valuenow", value);

        for (let index = 0; index < MAX_LEVEL; index++) {
            const segment = document.createElement("span");

            segment.className = "skills-progress-segment";
            segment.classList.toggle("filled", index < value);

            progress.appendChild(segment);
        }

        return progress;
    }

    return { create };
})();